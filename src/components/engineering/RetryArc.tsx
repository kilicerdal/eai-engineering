// Trace the arc and suspended ring on the original 620 × 775 reference grid.
// Matching the image's right-aligned cover crop keeps both endpoints visible.
import { ArcSwitch } from './ReplayDial';

export { ReplayProvider } from './ReplayDial';

export default function RetryArc() {
  return <>
    <svg className="retry-arc" aria-hidden="true" viewBox="0 0 620 775" preserveAspectRatio="xMaxYMid slice" fill="none">
      <path pathLength={1} d="M95 217C257 73 421 3 495 78V205" />
      <path pathLength={1} d="M495 205Q499 307 477 331" />
      <g transform="translate(495 205)"><circle r="18"/><text y="6">1</text></g>
      <g transform="translate(477 331)"><circle r="18"/><text y="6">2</text></g>
    </svg>
    <ArcSwitch />
  </>;
}
