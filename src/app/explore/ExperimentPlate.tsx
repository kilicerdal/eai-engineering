import type { ModelId } from '@/lib/explore-models';
import './ExperimentPlate.css';

const gold = '#f4cb8b';
const cyan = '#87c7c9';
const paper = '#102735';

function Bridge() {
  return <>
    <path d="M28 54V88H14M28 88H46M212 54V88H194M212 88H228M12 54H228" opacity=".65"/>
    <path d="M28 50L120 78L212 50M28 50H212" strokeDasharray="3 5" opacity=".6"/>
    <path d="M28 50C78 50 84 72 120 72S162 50 212 50" strokeWidth="4" stroke={gold}/>
    <path d="M120 12V58M112 49L120 58L128 49" stroke={gold} strokeWidth="3"/>
    <path d="M22 92H34M206 92H218M47 88H193" opacity=".38"/>
  </>;
}

function Waves() {
  // Both waves span 192 units with 12 units of amplitude.
  return <>{[2,4].map((cycles,i)=>{
    const step=192/cycles;
    return <g key={cycles} transform={`translate(24 ${32+i*43})`}>
      <path d="M-6 0H198" strokeDasharray="3 4" opacity=".5"/>
      <path stroke={i?cyan:gold} strokeWidth="2.8" d={'M0 0'+
        `q${step/4} -24 ${step/2} 0t${step/2} 0`.repeat(cycles)}/>
    </g>;
  })}</>;
}

function Circuit() {
  return <>{[0,1].map(i=>
    <g key={i} transform={`translate(${24+i*112} 21)`} stroke={i?cyan:gold}>
      <path d="M30 0H0V62H72V0H53M0 30V34"/>
      <path d={i?'M30 0L49 -13':'M30 0H53'} strokeWidth="3"/>
      <circle cx="30" cy="0" r="3" fill={paper}/><circle cx="53" cy="0" r="3" fill={paper}/>
      <path d="M0 25V39" stroke={paper} strokeWidth="5"/>
      <path d="M-9 26H9M-5 36H5"/>
      {!i&&<><circle cx="72" cy="31" r="24" fill={gold} stroke="none" opacity=".09"/>
        <path d="M51 31H56M88 31H93M55 14L60 19M84 43L89 48M55 48L60 43M84 19L89 14"/></>}
      <circle cx="72" cy="31" r="11" fill={i?paper:gold}/>
      <path d="M67 26L77 36M77 26L67 36" stroke={i?cyan:paper}/>
    </g>
  )}</>;
}

function Fall() {
  return <>
    <path d="M68 12V94M63 12H73M63 94H73M100 94H175M140 12V90" opacity=".7"/>
    {[0,1,2,3].map(t=><g key={t} transform={`translate(0 ${12+t*t*8})`}>
      <path d="M72 0H128" opacity=".45" strokeDasharray="2 4"/>
      <circle cx="140" r={t===0?2.5:4.5} fill={t===3?gold:paper} stroke={gold}/>
    </g>)}
    <path d="M164 34V77M158 70L164 77L170 70" stroke={gold}/>
  </>;
}

function Classifier() {
  return <>
    <path d="M24 12H148L92 94H24Z" fill={cyan} stroke="none" opacity=".08"/>
    <path d="M216 94H92L148 12H216Z" fill={gold} stroke="none" opacity=".08"/>
    <path d="M148 12L92 94" stroke="#eae0c8" strokeDasharray="5 5"/>
    {[[44,66],[77,75],[83,32],[55,43],[108,47],[66,55]].map(([x,y])=>
      <circle key={x} cx={x} cy={y} r="4.5"/>)}
    {[[128,77],[152,63],[173,78],[196,62],[184,31],[158,39]].map(([x,y])=>
      <rect key={x} x={x-4} y={y-4} width="8" height="8" fill={gold} stroke="none"/>)}
  </>;
}

function Route() {
  const nodes=[[20,55],[78,23],[74,84],[128,55],[169,17],[169,87],[220,55]];
  return <>
    <path d="M20 55L78 23L169 17L220 55L169 87L74 84L20 55M78 23L74 84L128 55L169 87M128 55L169 17" opacity=".64"/>
    <path d="M20 55L78 23L128 55H220" stroke={gold} strokeWidth="3"/>
    {nodes.map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r={x===20||x===220?7:5} fill={y===55?gold:paper} stroke={y===55?gold:cyan}/>)}
  </>;
}

function Orbit() {
  return <g transform="translate(120 53) rotate(-12)">
    <ellipse rx="99" ry="36" opacity=".75"/>
    <ellipse rx="68" ry="25" stroke={gold}/>
    <ellipse rx="39" ry="14" opacity=".6"/>
    <circle r="15" fill={gold} stroke="none" opacity=".14"/>
    <circle r="8" fill={gold} stroke="none"/>
    <circle cx="-68" r="5.5" fill={paper} stroke={gold}/>
    <circle cx="70" cy="25.5" r="5" fill={cyan}/>
    <circle cx="34" cy="-7" r="3" fill={cyan}/>
  </g>;
}

function Retries() {
  return <>
    {[0,1].map(i=><g key={i} transform={`translate(${19+69*i} ${20+34*i})`} stroke={i?gold:cyan}>
      <rect width="57" height="37" rx="3"/>
      <path d="M2 3L28 23L55 3M2 35L19 17M55 35L38 18"/>
    </g>)}
    <path d="M86 35H160L190 54M154 72L190 54H220M212 46L220 54L212 62" strokeDasharray="4 5"/>
    <circle cx="190" cy="54" r="6" fill={gold} stroke="none"/>
  </>;
}

const drawings: Record<ModelId,React.ReactNode>={
  bridge:<Bridge/>,waves:<Waves/>,circuit:<Circuit/>,fall:<Fall/>,
  'tiny-ai':<Classifier/>,route:<Route/>,orbit:<Orbit/>,retries:<Retries/>,
};

export default function ExperimentPlate({model}:{model:ModelId}){
  return <svg className="experiment-shelf-plate" aria-hidden="true" viewBox="0 0 240 106"
    fill="none" stroke={cyan} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {drawings[model]}
  </svg>;
}
