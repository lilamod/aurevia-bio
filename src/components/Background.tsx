/**
 * Fixed, full-viewport decorative backdrop: layered glow orbs, a faint grid,
 * and film-grain noise. Pure CSS — cheap to run, drawn behind every section.
 */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden w-screen">
      {/* Ambient glows */}
      <div className="absolute -top-[28%] left-1/2 h-[72vh] w-[92vw] max-w-screen -translate-x-1/2 rounded-full bg-helix-500/10 blur-[130px]" />
      <div className="absolute -bottom-[26%] left-[12%] h-[58vh] w-[58vw] max-w-screen animate-float-slow rounded-full bg-bio-600/10 blur-[130px]" />
      <div className="absolute -right-[14%] top-[32%] h-[56vh] w-[56vw] max-w-screen animate-float rounded-full bg-ion-600/10 blur-[140px]" />

      {/* Grid, faded toward the edges */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_30%,transparent_75%)] [-webkit-mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_30%,transparent_75%)]" />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
