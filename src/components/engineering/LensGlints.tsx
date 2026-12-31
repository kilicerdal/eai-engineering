// The points sit on the glass edges and dimension lines of optics.webp.
// A single scale and crop is shared across every contour.
export default function LensGlints() {
  return <span className="glass-study" aria-hidden="true">
    <svg viewBox="0 0 1860 846" fill="none">
      <defs>
        <radialGradient id="glass-glow">
          <stop stopColor="#fffef5"/>
          <stop offset=".09" stopColor="#fff1bd" stopOpacity=".96"/>
          <stop offset=".38" stopColor="#ffd97d" stopOpacity=".4"/>
          <stop offset="1" stopColor="#ffe297" stopOpacity="0"/>
        </radialGradient>
        <g id="glint">
          <circle r="88" fill="url(#glass-glow)"/>
          <path d="M-66 0L-3-2L0-32L3-2L66 0L3 2L0 32L-3 2Z" fill="#ffffea"/>
        </g>
      </defs>
      <g stroke="#ffefbc" strokeWidth="3">
        <path pathLength="1" d="M810 34h124m46 69h126m82 60h82m22 17h79"/>
        <path pathLength="1" d="M1024 715h379"/>
      </g>
      <g><use href="#glint" transform="translate(813 179) rotate(-38)"/><use href="#glint" transform="translate(762 707) scale(.8)"/></g>
      <g><use href="#glint" transform="translate(1021 292) rotate(-70) scale(.85)"/></g>
      <g><use href="#glint" transform="translate(1288 408) scale(.75)"/></g>
      <g><use href="#glint" transform="translate(1397 398) scale(.67)"/></g>
    </svg>
  </span>;
}
