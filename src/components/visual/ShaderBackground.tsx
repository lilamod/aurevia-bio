import { useEffect, useRef } from 'react'

/**
 * Lightweight WebGL fluid-gradient backdrop. Runs a single full-screen fragment
 * shader (cheap on the GPU) that drifts three bio-luminescent color blobs.
 * - Pauses when scrolled off-screen (IntersectionObserver)
 * - Renders one static frame under prefers-reduced-motion
 * - DPR clamped to keep fill-rate sane on retina displays
 * Falls back silently to nothing if WebGL is unavailable.
 */
const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

// hue-ish palette in our bio / ion / helix range
vec3 bio  = vec3(0.122, 0.827, 0.690); // #1fd3b0
vec3 ion  = vec3(0.298, 0.482, 1.000); // #4c7bff
vec3 helix= vec3(0.478, 0.384, 0.965); // #7a63f6

float blob(vec2 uv, vec2 c, float r){
  float d = length(uv - c);
  return smoothstep(r, 0.0, d);
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  uv.x *= u_res.x / u_res.y;
  float t = u_time * 0.06;

  vec2 c1 = vec2(0.30 + 0.18*sin(t*1.1), 0.35 + 0.12*cos(t*0.9));
  vec2 c2 = vec2(0.75 + 0.15*cos(t*0.8), 0.70 + 0.14*sin(t*1.2));
  vec2 c3 = vec2(0.55 + 0.20*sin(t*0.6), 0.25 + 0.16*cos(t*1.0));

  float a = blob(uv, c1, 0.55) * 0.9;
  float b = blob(uv, c2, 0.50) * 0.8;
  float d = blob(uv, c3, 0.45) * 0.7;

  vec3 col = bio*a + ion*b + helix*d;
  // keep it subtle — this is a backdrop, not a spotlight
  col *= 0.10;
  gl_FragColor = vec4(col, 1.0);
}
`

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let running = true
    const start = performance.now()

    const render = (now: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (running && !reduced) raf = requestAnimationFrame(render)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        running = e.isIntersecting
        if (running && !reduced) raf = requestAnimationFrame(render)
        else cancelAnimationFrame(raf)
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    if (reduced) render(start)
    else raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      gl.deleteProgram(prog)
      gl.deleteBuffer(buf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 h-full w-full opacity-70"
    />
  )
}
