import { mismatches } from "@/lib/rebate";
import RebateBench from "./RebateBench";
import "./optical-bench.css";

// A drafting plate, drawn in section. The coin sits on the optical axis.
// The five banks below the drawing each stand for 100 affected prices.
export default function OpticalBench() {
  return (
    <RebateBench prices={mismatches(1)} remaining={mismatches(2).length} coin={<>
      <ellipse cy="3" rx="51" ry="51" fill="#5c2b15" stroke="#ac6b2e"/>
      <circle r="51" fill="url(#bench-metal)" stroke="#ffdd9e" strokeWidth="2"/>
      <circle r="47" stroke="#4d210a" strokeWidth="2"/>
      <circle r="44" stroke="#ffcf8b" strokeDasharray="1 3" strokeWidth="3"/>
      <path d="M-25 25Q0 34 25 25M-18 -24Q0 -30 18 -24" stroke="#ffe9b6"/>
    </>}>
      <defs>
        <pattern id="bench-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" stroke="#97bcb7" opacity=".21"/>
        </pattern>
        <linearGradient id="bench-glass" x1="0" y1="0" x2=".94" y2=".2">
          <stop stopColor="#d4f9ff"/>
          <stop offset=".12" stopColor="#80d2c7" stopOpacity=".55"/>
          <stop offset=".36" stopColor="#307079" stopOpacity=".12"/>
          <stop offset=".68" stopColor="#61becb" stopOpacity=".24"/>
          <stop offset=".92" stopColor="#b8f3e0" stopOpacity=".68"/>
          <stop offset="1" stopColor="#34737b"/>
        </linearGradient>
        <linearGradient id="spectrum" x1="0" x2=".2" y1="0" y2="1">
          <stop stopColor="#91caff"/><stop offset=".38" stopColor="#59ebcb"/>
          <stop offset=".58" stopColor="#ffe5a4"/><stop offset=".84" stopColor="#dc8447"/><stop offset="1" stopColor="#b89aff"/>
        </linearGradient>
        <linearGradient id="bench-metal" x1="0" y1=".2" x2=".9" y2=".8">
          <stop stopColor="#6e2e0b"/><stop offset=".22" stopColor="#fcce91"/>
          <stop offset=".43" stopColor="#d47e40"/><stop offset=".72" stopColor="#73320d"/>
          <stop offset="1" stopColor="#f1ad67"/>
        </linearGradient>
        <radialGradient id="bench-beam">
          <stop stopColor="currentColor" stopOpacity=".3"/>
          <stop offset="1" stopColor="currentColor" stopOpacity="0"/>
        </radialGradient>
        <g id="bench-lens">
          <path d="M-6 -89 Q-55 0 -6 89H5Q55 0 5 -89Z" fill="url(#bench-glass)" stroke="url(#spectrum)" strokeWidth="2.2"/>
          <ellipse rx="19" ry="89" stroke="#f9d6a2"/>
          <path d="M-10 -89H10M-10 89H10" stroke="#ffcd8d" strokeWidth="5"/>
          <path d="M-10 -70Q-32 -22 -19 34M11 63Q19 34 19 14" stroke="white" strokeWidth="2"/>
          <path d="M0 -114V114" strokeDasharray="7 4 1 4" stroke="#eedeb4" opacity=".65"/>
        </g>
        <path id="lens-point" fill="white" d="M-21-76l2 22 14 2-14 2-2 12-1-12-14-2 14-2Z"/>
        <path id="bench-tick" d="M0 -90v6M5 -90v3M10 -89v3" stroke="#e7c992"/>
      </defs>
      <rect x="3" y="4" width="594" height="236" fill="url(#bench-grid)"/>
      <g transform="translate(0 120)">
        <ellipse cx="312" rx="274" ry="115" fill="url(#bench-beam)" opacity=".68"/>
        <path stroke="#ddc692" strokeDasharray="14 4 2 4" d="M8 0H592"/>
        <g stroke="currentColor">
          <path d="M13 -62H166L355 -18L480 0L583 21M13 62H166L355 18L480 0L583 -21"/>
          <path d="M13 -32H166L355 -7L480 0L583 9M13 32H166L355 7L480 0L583 -9" opacity=".65"/>
          <path d="M13 -62H166L480 0L166 62H13Z" fill="currentColor" fillOpacity=".075" stroke="none"/>
        </g>
        <g transform="translate(480)">
          <circle r="102" stroke="#b59458" opacity=".48"/>
          <circle r="78" stroke="#eed2a7" opacity=".7"/>
          <circle r="65" strokeDasharray="2 4" stroke="#eed2a7"/>
          {Array.from({length: 36}, (_,i) => <use key={i} href="#bench-tick" transform={`rotate(${i * 10})`}/>)}
          <path d="M0 -112V112M-112 0H112" stroke="#ffe0a6" strokeDasharray="6 4"/>
        </g>
        <g className="glass-element" transform="translate(166)"><use className="objective" href="#bench-lens"/><use href="#lens-point"/></g>
        <g className="glass-element" transform="translate(248) scale(.7 .76)"><use href="#bench-lens"/><use href="#lens-point"/></g>
        <g className="glass-element" transform="translate(345) scale(.86 .9)"><use className="eyepiece" href="#bench-lens"/><use href="#lens-point"/></g>
        <path stroke="#e4cca1" d="M4 -99v-16h16m556 0h17v16M4 99v16h16m556 0h17V99"/>
      </g>
    </RebateBench>
  );
}
