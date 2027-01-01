import "server-only";

// Decorative copperplates. The chapter text contains the evidence itself.
const ink="#071e26", copper="#c66c3b", mint="#97ddcb", paper="#ffe5b9";
const repeat=(n:number,line:(i:number)=>string)=>Array.from({length:n},(_,i)=>line(i)).join("");
const circle=(x:number,y:number,r:number)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0`;
const graduations=repeat(60,i=>{
  const a=i*Math.PI/30;
  const point=(r:number)=>[180+Math.round(r*Math.cos(a)),99+Math.round(r*Math.sin(a))].join(" ");
  return "M"+point(70)+"L"+point(i%5===0?57:64);
});

// The same strokes appear next to the case and inside the inspection lens.
const caseDrawings = [
  // Rounding fork, price step, competing withdrawals, lost focus, matching errors.
  'M6 24H17Q22 24 22 19V10H41M35 4L41 10L35 16M14 24Q22 24 22 32V38H41M35 32L41 38L35 44M4 18V30',
  'M6 39H43M9 43V5M9 31H25V13H42M22 10L25 7L28 10M25 31V38M18 31H16',
  'M4 10H12L21 21M44 10H36L27 21M15 20L21 21L21 15M33 20L27 21L27 15M7 26H41V41H7ZM13 32H24M13 36H20M34 33H35',
  'M5 13V6H13M35 6H43V13M43 35V42H35M13 42H5V35M10 17H28V31H10ZM15 20V28M32 19L41 24L32 29M23 24H40',
  'M4 8H20V25H4ZM28 8H44V25H28ZM9 13L15 20M15 13L9 20M33 13L39 20M39 13L33 20M12 29L24 35L36 29M24 35V43',
];

export function CaseDrawing({ index }: { index:number }) {
  return <svg viewBox="0 0 48 48" width="44" height="44" fill="none" aria-hidden="true">
    <path d={caseDrawings[index]} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
  </svg>;
}

function Cent({x,y,r}:{x:number;y:number;r:number}){
  return <g transform={`translate(${x} ${y}) scale(${r/50})`} stroke={paper}>
    <circle r="49" fill={copper} strokeWidth="3"/>
    <circle r="44" strokeDasharray="2 3" strokeWidth="3"/>
    <circle r="39" stroke={ink}/>
    <path d="M14-19A24 24 0 1 0 14 19M6-31L-7 31" stroke={ink} strokeWidth="9"/>
    <path d="M16-20A24 24 0 1 0 16 18M8-32L-5 30" strokeWidth="6"/>
  </g>;
}

// Use lettered parts so the drawing stays distinct from the numbered process.
// Each leader belongs to its component, so a stage can light up both.
function Assembly({foil}:{foil:string}){
  const key=(i:number,x:number,y:number,d:string)=><g stroke={mint} strokeWidth=".9">
    <path d={d}/>
    <circle cx={x} cy={y} r="10.5" fill={ink}/>
    <text x={x} y={y+4} fill={paper} stroke="none" textAnchor="middle" fontSize="13" fontFamily="monospace">{"ABCDEF"[i-1]}</text>
  </g>;
  return <g className="ri-assembly">
    <defs>
      <path id="ri-yoke" d="M-7 -4H7L3 3V8A6 6 0 1 1-3 8V3Z"/>
      <path id="ri-bowl" d="M-43 0Q-28 18-4 17L0 19L4 17Q28 18 43 0Z"/>
      <g id="ri-hanger">
        <path d="M0 0L-39 41M0 0V39M0 0L39 41" strokeDasharray="2 1.5"/>
        <circle r="3" fill={ink}/>
        <path d="M-39 41v5M0 39v4M39 41v5"/>
      </g>
    </defs>
    <g stroke={mint} strokeWidth=".55" strokeDasharray="3 3">
      <path d="M88 21V161M272 21V161M112 71H248M112 95H248M88 154H272"/>
      <circle cx="180" cy="71" r="39"/>
      <circle cx="180" cy="71" r="45"/>
    </g>
    <g data-part="1">
      <use href="#ri-yoke" x="88" y="54" fill={foil}/>
      <use href="#ri-hanger" x="88" y="79"/>
      {key(1,27,40,"M38 40H56L76 56")}
    </g>
    <g data-part="2">
      <path d="M79 32Q99 44 156 24H204Q261 44 281 32L278 42Q249 48 199 35L194 40H166L161 35Q111 48 82 42Z" fill={foil}/>
      <path stroke={ink} strokeWidth="1" d="M91 39Q119 41 157 29H203Q241 41 269 39M162 28V36M198 28V36"/>
      <path d={repeat(7,i=>'M'+(167+i*4)+' 32v6')} stroke={ink} strokeWidth=".85"/>
      {key(2,130,21,"M130 31V34")}
    </g>
    <g data-part="3">
      <circle cx="180" cy="71" r="20" strokeWidth="4" fill={ink}/>
      <circle cx="180" cy="71" r="15" strokeDasharray="1 2"/>
      <circle cx="180" cy="71" r="9" fill={foil}/>
      <path d="M174 74L186 68" stroke={ink}/>
      {key(3,324,40,"M314 40H305L285 67H208")}
    </g>
    <g data-part="4">
      <use href="#ri-yoke" x="272" y="54" fill={foil}/>
      <use href="#ri-hanger" x="272" y="79"/>
      {key(4,329,114,"M319 114H311L290 92")}
    </g>
    <g data-part="5">
      {[88,272].map(x=><g key={x} transform={'translate('+x+' 134)'}>
        <use href="#ri-bowl" fill={foil}/>
        <ellipse rx="43" ry="4" fill={ink}/>
        <path d="M-19 10Q0 16 19 10" stroke={ink} strokeWidth=".8"/>
      </g>)}
      {key(5,229,171,"M238 165L252 151")}
    </g>
    <g data-part="6">
      <path d="M170 101H190L186 109L190 138L201 147H159L170 138L174 109Z" fill={foil}/>
      <path d="M151 155H209L218 163H142ZM145 168H215" strokeWidth="3"/>
      <path d="M178 109L176 137M182 109L184 137M170 140H190" stroke={ink} strokeWidth=".8"/>
      {key(6,31,165,"M42 165H102L130 151H148")}
    </g>
  </g>;
}

function Detail({id,foil}:{id:string;foil:string}){
  switch(id){
    case "decision":return <>
      <path d="M174 48L166 151 131 169H229L194 151 186 48Z" fill={foil}/>
      <path d="M117 174H243M162 152H198M165 141H195M180 23V41" strokeWidth="4"/>
      <g className="ri-beam" style={{transformOrigin:"180px 58px"}}>
        <path d="M65 57Q83 70 139 49T180 58Q199 36 221 49T295 57" strokeWidth="7"/>
        {[65,295].map(x=><g key={x} style={{transformOrigin:x+"px 57px"}}>
          <ellipse cx={x} cy="170" rx="30" ry="1.65" fill={ink} stroke="none"/>
          <path d={`M${x} 57l-44 88h88Z`} stroke={paper} strokeDasharray="4 2"/>
          <path d={`M${x-44} 145q44 45 88 0Z`} fill={foil}/>
          <circle cx={x} cy="57" r="5" fill={ink}/>
          {x===65?<path d="M46 121L62 138 86 104" stroke={mint} strokeWidth="8"/>:<Cent x={x} y={123} r={21}/>}
        </g>)}
      </g>
      <circle cx="180" cy="58" r="15" fill={ink} strokeWidth="6"/>
    </>;
    case "penny":return <>
      <path d={repeat(6,i=>circle(133+i*3,98,75))} fill={ink}/>
      <Cent x={152} y={98} r={76}/>
      <path d="M240 98H304L282 78M304 98L282 118" strokeWidth="5" stroke={mint}/>
    </>;
    case "architecture":return <Assembly foil={foil}/>;
    case "policy":return <>
      <path d="M72 164V31H287V164M83 164V43H275V164M58 163H96M260 163H300" strokeWidth="5"/>
      <path d={repeat(12,i=>`M${145+i*9} 46V163`)} stroke={mint}/>
      <path d="M14 106H135L112 88M135 106L112 124M250 106H345" strokeWidth="5"/>
      <Cent x={194} y={106} r={32}/>
    </>;
    case "cases":return <>
      <path d={repeat(5,i=>`M62 ${40+i*22}H304`)} stroke={mint} opacity=".6"/>
      <path d="M195 121L294 168 282 184 185 132Z" fill={foil}/>
      <circle cx="147" cy="86" r="64" fill={ink} strokeWidth="8"/>
      <circle cx="147" cy="86" r="54" stroke={mint}/>
      <g className="ri-lens-cent"><Cent x={147} y={86} r={35}/></g>
      {caseDrawings.map((d,i)=><path key={d} className="ri-lens-case" data-lens={i}
        transform="translate(111 50) scale(1.5)" d={d} stroke={paper} strokeWidth="2.2" strokeLinecap="round"/>)}

      <path d="M105 80Q108 56 133 47" stroke={paper} strokeWidth="5"/>
    </>;
    case "ai":return <>
      <path d={repeat(3,i=>repeat(4,j=>`M54 ${41+i*58}L180 ${30+j*46}L306 ${41+i*58}`))} stroke={mint} opacity=".8"/>
      <path d={repeat(3,i=>circle(54,41+i*58,11)+circle(306,41+i*58,11))+repeat(4,i=>circle(180,30+i*46,12))} fill={ink} strokeWidth="4"/>
      <Cent x={306} y={99} r={24}/>
    </>;
    case "review":
    case "explore":return <>
      <circle cx="180" cy="99" r="82" fill={ink} strokeWidth="6"/>
      <circle cx="180" cy="99" r="75"/>
      <path d={graduations} stroke={mint}/>
      {id==="review"?<>
        <path d="M180 99V46M180 99L219 124" strokeWidth="7"/>
        <path d="M180 99L238 72" stroke={copper} strokeWidth="3"/>
        <Cent x={180} y={99} r={14}/>
      </>:<>
        <path d="M128 145L161 81 234 52 199 115Z" fill={foil}/>
        <path d="M128 145L161 81 234 52Z" fill={mint}/>
        <Cent x={180} y={99} r={13}/>
      </>}
    </>;
    case "evidence":return <>
      <path d="M86 25H276V172H86Z" fill={ink} strokeWidth="5"/>
      <path d="M97 25V172M131 25V172M143 45H254M143 53H199"/>
      <path d={repeat(3,i=>`M105 ${78+i*29}l7 7 12-15M144 ${80+i*29}h104m-104 8h64`)} stroke={mint} strokeWidth="3"/>
      <Cent x={268} y={138} r={38}/>
    </>;
    case "implementation":return <>
      <path d="M81 46L26 99 81 152M279 46L334 99 279 152" stroke={mint} strokeWidth="7"/>
      <circle cx="180" cy="99" r="61" strokeWidth="28" strokeDasharray="12 12"/>
      <circle cx="180" cy="99" r="52" fill={ink} strokeWidth="8"/>
      <Cent x={180} y={99} r={32}/>
    </>;
  }
}

export default function ChapterPlate({chapter}:{chapter:string}){
  const foil='ri-foil-'+chapter;
  return <svg className="ri-plate" viewBox="0 0 360 198" aria-hidden="true" focusable="false" fill="none">
    <defs>
      <linearGradient id={foil} x2="1" y2=".3">
        <stop stopColor="#b77e49"/><stop offset=".3" stopColor="#ffe7b7"/>
        <stop offset=".5" stopColor="#d39052"/><stop offset=".7" stopColor="#ffebbd"/><stop offset="1" stopColor="#bf8851"/>
      </linearGradient>
    </defs>
    <path d="M6 7H354V191H6ZM0 99H360M180 0V198M56 7V191M304 7V191" stroke={mint} opacity=".32"/>
    <path d="M6 12H354M6 186H354" stroke={paper} strokeDasharray="1 6" strokeWidth="5" opacity=".42"/>
    <g stroke={`url(#${foil})`} strokeWidth="1.7" strokeLinejoin="round">
      <Detail id={chapter} foil={`url(#${foil})`}/>
    </g>
  </svg>;
}
