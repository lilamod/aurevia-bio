/**
 * Stylized fluorescence-microscopy field — a realistic cell population rendered
 * as an SVG, then shown twice: once as a noisy, blurred "raw capture" and once
 * as a crisp, labeled "Aurion-reconstructed" view. Shared by the Before/After
 * slider so both panes show the SAME cells, just at different fidelity.
 */

interface Cell {
  x: number
  y: number
  r: number
  rot: number
  /** membrane / cytoplasm color (hex) */
  color: string
  /** nucleus opacity */
  nuc: number
}

const FIELD: Cell[] = [
  { x: 15, y: 22, r: 13, rot: -10, color: '#1fd3b0', nuc: 0.8 },
  { x: 45, y: 14, r: 16, rot: 25, color: '#4c7bff', nuc: 0.75 },
  { x: 78, y: 26, r: 12, rot: -30, color: '#9682ff', nuc: 0.85 },
  { x: 30, y: 58, r: 18, rot: 15, color: '#4c7bff', nuc: 0.8 },
  { x: 60, y: 64, r: 14, rot: -15, color: '#1fd3b0', nuc: 0.7 },
  { x: 88, y: 70, r: 17, rot: 35, color: '#9682ff', nuc: 0.8 },
  { x: 10, y: 84, r: 11, rot: 10, color: '#1fd3b0', nuc: 0.7 },
  { x: 52, y: 40, r: 9, rot: 0, color: '#46e6c3', nuc: 0.6 },
  { x: 92, y: 12, r: 9, rot: 20, color: '#6fa1ff', nuc: 0.6 },
  { x: 36, y: 86, r: 10, rot: -20, color: '#b6a6ff', nuc: 0.65 },
]

/** One elongated "cargo" cell, drawn separately so it can be flagged. */
function CargoCell() {
  return (
    <g transform="translate(55 78)">
      <ellipse
        rx="16"
        ry="9"
        fill="rgba(31,211,176,0.10)"
        stroke="#1fd3b0"
        strokeWidth="1"
        transform="rotate(-28)"
      />
      <ellipse
        rx="5"
        ry="3.4"
        fill="rgba(6,10,19,0.7)"
        stroke="rgba(31,211,176,0.8)"
        strokeWidth="0.6"
        transform="rotate(-28)"
      />
    </g>
  )
}

function CellLayer({ dim = false }: { dim?: boolean }) {
  return (
    <>
      {FIELD.map((c, i) => (
        <g
          key={i}
          transform={`translate(${(c.x / 100) * 320} ${(c.y / 100) * 200}) rotate(${c.rot})`}
        >
          {/* cytoplasm */}
          <ellipse
            rx={c.r}
            ry={c.r * 0.82}
            fill={c.color}
            fillOpacity={dim ? 0.06 : 0.12}
            stroke={c.color}
            strokeOpacity={dim ? 0.18 : 0.85}
            strokeWidth={dim ? 0.6 : 1}
          />
          {/* nucleus */}
          <ellipse
            rx={c.r * 0.45}
            ry={c.r * 0.4}
            fill="#04060b"
            fillOpacity={0.72}
            stroke={c.color}
            strokeOpacity={dim ? 0.2 : 0.55}
            strokeWidth="0.5"
          />
          {/* nucleolus */}
          <circle cx={c.r * 0.18} cy={-c.r * 0.1} r={c.r * 0.14} fill={c.color} fillOpacity={dim ? 0.1 : c.nuc} />
          {/* speckled organelles */}
          {Array.from({ length: 3 }).map((_, j) => (
            <circle
              key={j}
              cx={c.r * 0.6 * Math.cos(j * 2.1)}
              cy={c.r * 0.55 * Math.sin(j * 2.1)}
              r="1.1"
              fill="#ffffff"
              fillOpacity={dim ? 0.05 : 0.35}
            />
          ))}
        </g>
      ))}
      <CargoCell />
    </>
  )
}

/** Low-fidelity layer: grain + fog that obscure the underlying signal. */
function NoiseLayer() {
  const dots = Array.from({ length: 260 })
  return (
    <g opacity="0.5">
      {dots.map((_, i) => (
        <circle
          key={i}
          cx={(i * 37) % 320}
          cy={(i * 61) % 200}
          r="0.7"
          fill="#ffffff"
          fillOpacity="0.12"
        />
      ))}
    </g>
  )
}

/** A clean fluorescent "raw capture" — cells present but buried in noise. */
export function RawCapture() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="200" fill="#05080f" />
      <CellLayer dim />
      <NoiseLayer />
      {/* vignette */}
      <rect width="320" height="200" fill="url(#vignette)" />
      <defs>
        <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/** The model-reconstructed view — the same cells, sharp, labeled, measured. */
export function ReconstructedView() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="200" fill="#05080f" />
      <CellLayer />
      {/* overlay grid — "model confidence" */}
      <g opacity="0.14" stroke="#9dbdff" strokeWidth="0.4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="200" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="320" y2={i * 50} />
        ))}
      </g>
      {/* segment overlay on the cargo cell */}
      <g opacity="0.55" stroke="#1fd3b0" strokeWidth="1.2" strokeDasharray="3 3" fill="none">
        <rect x="300" y="100" width="14" height="14" rx="2" />
      </g>
      {/* scale bar */}
      <g>
        <rect x="16" y="180" width="34" height="3" fill="#f3f7fc" />
        <text x="16" y="195" fill="#93a2bb" fontSize="7" fontFamily="ui-monospace, monospace">
          2 µm
        </text>
      </g>
      <rect width="320" height="200" fill="url(#vignette)" />
      <defs>
        <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
    </svg>
  )
}