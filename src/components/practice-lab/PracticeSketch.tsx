import type {PracticeCase} from '@/lib/practice-lab-content';

// Five marginal studies for the rotating case. No outcome or answer is illustrated.
function Drawing({topic}:{topic:PracticeCase['group']}) {
  switch (topic) {
    case 'ISTQB': return <>
      <g transform="rotate(-12 160 126)">
        <path d="M72 31H222V221H72Z M66 24H216V214H66Z" fill="#152937"/>
        <path d="M66 24H216V53H66Z M82 72H98V88H82Z M82 105H98V121H82Z M82 138H98V154H82Z" fill="url(#graphite)"/>
        <path d="M112 74H192M112 83H167M112 107H180M112 116H188M112 140H164M112 149H190M82 178H151M82 188H125"/>
      </g>
      <path d="M218 151L271 201Q278 216 261 213L208 163Z" fill="url(#graphite)"/>
      <circle cx="186" cy="120" r="54" fill="#122934"/>
      <circle cx="186" cy="120" r="49" strokeWidth="2.5"/>
      <path d="M153 113L198 103M155 123L209 111M157 133L211 121M157 143L193 135M150 91Q174 70 199 81"/>
      <path d="M184 97L217 90L222 126L191 133Z" stroke="#f5c16e" strokeWidth="2"/>
    </>;
    case 'Reading': return <>
      <path d="M28 71Q99 38 160 75Q221 38 292 71L303 179Q224 152 160 191Q96 152 17 179Z" fill="#152937"/>
      <path d="M17 179V193Q89 165 160 205Q231 165 303 193V179Q224 152 160 191Q96 152 17 179Z" fill="url(#graphite)"/>
      <path d="M160 76V201M208 59L209 122L224 109L235 117L234 55Z" fill="url(#graphite)"/>
      {Array.from({length:8},(_,i)=><path key={i} d="M45 78Q92 57 146 83 M175 83Q211 62 267 77" transform={`translate(0 ${i*10})`}/>)}
    </>;
    case 'AWS': return <>
      {[105,58,11].map(y=><g key={y} transform={`translate(0 ${y})`}>
        <path d="M42 72L158 24L278 72L160 126Z" fill="#122934"/>
        <path d="M42 72V91L160 146V126Z M278 72V91L160 146V126Z" fill="url(#graphite)"/>
        <path d="M83 90V109M90 94V113M97 98V117M104 101V120M111 105V124M186 123L231 103" strokeWidth="2"/>
        <circle cx="252" cy="93" r="3" fill="#f6c877"/>
      </g>)}
      <path d="M85 82L158 50L228 80L159 110Z M105 83L159 60L207 81L159 102Z"/>
    </>;
    case 'AI': return <>
      {[0,1,2].map(i=><g key={i} transform={`translate(${i*78} ${i*7})`}>
        <path d="M51 34L111 15L118 176L58 201Z" fill="#132636" fillOpacity=".8"/>
        {[0,1,2,3].map(j=><g key={j} transform={`translate(${j*2} ${j*38})`}>
          {i<2&&<path d="M80 45L158 52M80 45L160 90" opacity=".6"/>}
          <ellipse cx="80" cy="45" rx="10" ry="13" fill="url(#graphite)"/>
        </g>)}
      </g>)}
    </>;
    case 'Engineering': return <>
      <circle cx="146" cy="123" r="92" fill="url(#graphite)"/>
      <circle cx="146" cy="123" r="77" fill="#132836"/>
      {Array.from({length:24},(_,i)=><path key={i} transform={`rotate(${i*15} 146 123)`} d="M138 32L140 18H152L154 32 M146 47V52"/>)}
      {Array.from({length:6},(_,i)=><path key={i} transform={`rotate(${i*60} 146 123)`} d="M136 48L140 92H152L156 48" fill="url(#graphite)"/>)}
      <circle cx="146" cy="123" r="32"/><circle cx="146" cy="123" r="19"/>
      <path d="M146 8V238M33 123H280" strokeDasharray="12 3 2 3"/>
    </>;
  }
}

export default function PracticeSketch({weekly}:{weekly:PracticeCase}) {
  return <figure className="practice-sketch" aria-hidden="true">
    <svg viewBox="0 0 320 250" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="graphite" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M1 0V6M3 0V4" strokeWidth=".65"/>
        </pattern>
      </defs>
      <g opacity=".34" strokeWidth=".65">
        <path d="M16 33H306M16 213H306M42 9V237M278 9V237M16 178L304 50M16 50L304 178"/>
        <circle cx="160" cy="123" r="108" strokeDasharray="10 4 2 3"/>
        <path d="M17 33V213M10 39L24 27M10 219L24 207M278 228H42M48 222L36 234M284 222L272 234"/>
      </g>
      <Drawing topic={weekly.group}/>
    </svg>
    <figcaption>{weekly.title}</figcaption>
  </figure>
}
