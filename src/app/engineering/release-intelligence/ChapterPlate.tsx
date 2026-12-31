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

function Cent({x,y,r}:{x:number;y:number;r:number}){
  return <g transform={`translate(${x} ${y}) scale(${r/50})`} stroke={paper}>
    <circle r="49" fill={copper} strokeWidth="3"/>
    <circle r="44" strokeDasharray="2 3" strokeWidth="3"/>
    <circle r="39" stroke={ink}/>
    <path d="M14-19A24 24 0 1 0 14 19M6-31L-7 31" stroke={ink} strokeWidth="9"/>
    <path d="M16-20A24 24 0 1 0 16 18M8-32L-5 30" strokeWidth="6"/>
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
    case "architecture":return <>
      {[0,1,2].map(i=><g key={i} transform={`translate(0 ${-i*36})`}>
        <path d="M180 90L307 132 180 174 53 132Z" fill={i===1?"#77523e":ink} strokeWidth="3"/>
        <path d="M129 116L255 157M232 116L106 157M76 124L204 167M279 123L151 164" stroke={mint}/>
      </g>)}
      <path d="M53 60V132M307 60V132M180 103V174" strokeDasharray="4 4"/>
      <Cent x={180} y={59} r={24}/>
    </>;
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
      <Cent x={147} y={86} r={35}/>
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
