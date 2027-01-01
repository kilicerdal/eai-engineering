'use client';
import {useId,useMemo,type ReactNode} from 'react';
import {
  bridgeDeflection, bridgeVisualScale, waveAt, waveResponse, circuit, fallAt, fallTime,
  orbit, number, type Point, type ModelId, type Settings, type Extras
} from '@/lib/explore-models';
import {ClassifierDiagram, RouteDiagram, RetryDiagram} from './DataDiagrams';
import './models.css';

type Props = {
  id: ModelId;
  s: Settings;
  extras: Extras;
  progress: number;
  onExtras?: (e:Extras)=>void;
  scaleOverride?: number;
};

const path = (points: Point[]) => points.map((p,i) =>
  `${i?'L':'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`
).join(' ');

function Diagram({title,caption,children}: {title:string; caption:ReactNode; children:ReactNode}) {
  const grid = useId();
  return <figure className="room-figure model-plate">
    <svg viewBox="0 0 700 360" role="img" aria-label={title}>
      <defs>
        <pattern id={grid} width="35" height="35" patternUnits="userSpaceOnUse">
          <path d="M35 0H0V35" fill="none" stroke="#acccdb" opacity=".08"/>
        </pattern>
      </defs>
      <rect width="700" height="360" fill={`url(#${grid})`}/>
      {children}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Beam({s,scale}: {s:Settings;scale:number}) {
  const base = 120;
  const pts = Array.from({length:101},(_,i)=>({x:70+i*5.6,y:base+bridgeDeflection(s,s.span*i/100)*scale}));
  const x = 70+560*s.position/100;
  const deflection = bridgeDeflection(s,s.span*s.position/100);
  const loaded = base + deflection*scale;
  const labelY = Math.max(211,...pts.map(p=>p.y+28));
  const sign = x>350 ? -1 : 1;
  const value = number(deflection*1000)+' mm';
  return <Diagram title={`Simply supported beam. The deflection under the ${s.load} kN load is ${value}.`}
    caption={<>The <strong>dashed line</strong> marks the unloaded span. Bending is magnified to fit. Compare the measured deflections across runs.</>}>
    <g className="beam-supports" stroke="#d4b77e" strokeWidth="2.5" fill="#26353b">
      <path d="M45 164 70 120 95 164Z M605 164 630 120 655 164Z"/>
      <circle cx="70" cy="120" r="6"/>
      {[616,630,644].map(cx=><circle key={cx} cx={cx} cy="171" r="6"/>)}
      <path d="M35 166H105 M595 179H665"/>
      {[44,56,68,80,92,104].map(a=><path key={a} d={`M${a} 166l-8 8m568 5-8 8`} opacity=".7"/>)}
    </g>
    <path d={path(pts)} stroke="#e4be7c" strokeWidth={5+s.depth/4} fill="none"/>
    <path d="M70 120H630" stroke="#091d28" opacity=".75" strokeWidth="4" strokeDasharray="9 7"/>
    <path d="M70 120H630" stroke="#d0dce5" strokeWidth="2.5" strokeDasharray="9 7"/>
    <text x={sign>0?606:94} y="96" textAnchor={sign>0?'end':'start'}>Unloaded</text>
    <g className="beam-measure" stroke="#ace4ea" strokeWidth="3" fill="none">
      <path d={`M${x} 52V100l-9 -14m9 14l9 -14`}/>
      <path d={`M${x} 120V${loaded} m-9 -6 18 12 M${x-9} 114l18 12`} stroke="#071722" strokeWidth="6"/>
      <path d={`M${x} 120V${loaded} m-9 -6 18 12 M${x-9} 114l18 12`}/>
      <path d={`M${x} ${loaded+8}V${labelY-7}h${sign*18}`} strokeWidth="1.5"/>
    </g>
    <text x={x} y="39" textAnchor="middle">{s.load} kN</text>
    <text x={x+sign*29} y={labelY} textAnchor={sign>0?'start':'end'} className="measure-value">{value}</text>
    <path d="M70 305v18m0-9h560m0-9v18" stroke="#829da6" strokeWidth="2"/>
    <text x="350" y="350" textAnchor="middle">{s.span} m span</text>
  </Diagram>;
}

function Waves({s,progress}: {s:Settings;progress:number}) {
  const samples = Array.from({length:241},(_,i)=>({x:94+i*2.25,v:waveAt(s,i/24,progress*4)}));
  const amplitude = number(2*s.amplitude*Math.abs(Math.cos(s.phase*Math.PI/360)));
  const project = (v:number) => 170-v*6;
  const last = samples[samples.length-1].v;
  const a = project(last.a), b = project(last.b);
  const separation = Math.max(0,(36-Math.abs(a-b))/2) * (a<=b ? 1 : -1);
  return <Diagram title={`Two traveling waves over ten metres. Their sum has amplitude ${amplitude} cm.`}
    caption={<><strong>Sum in gold · {amplitude} cm</strong> amplitude. Wavelength {number(2/s.frequency)} m. Separate oscillator response {number(waveResponse(s))} cm.</>}>
    <text x="72" y="27" textAnchor="end">cm</text>
    <path d="M84 50V290" stroke="#92aebb" strokeWidth="2"/>
    {[-20,-10,0,10,20].map(v=><g key={v} transform={`translate(0 ${project(v)})`}>
      <path d="M75 0H95" stroke="#bcd2d6" strokeWidth="2"/>
      <path d="M95 0H634" stroke="#879ea8" strokeWidth={v===0?2:1} opacity={v===0?1:.38}/>
      <text x="65" y="8" textAnchor="end">{v}</text>
    </g>)}
    {(['a','b','sum'] as const).map((key,j)=>{
      const d=path(samples.map(p=>({x:p.x,y:project(p.v[key])})));
      return <g key={key} fill="none" strokeDasharray={key==='b'?'12 9':undefined} strokeLinecap="round">
        {j>0 && <path d={d} stroke="#112736" strokeWidth="9"/>}
        <path d={d} stroke={['#98e1ec','#d8befc','#ffd285'][j]} strokeWidth={j===2?4.5:3}/>
      </g>;
    })}
    <path d={`M634 ${a}L651 ${a-separation}`} stroke="#98e1ec" strokeWidth="2"/>
    <path d={`M634 ${b}L651 ${b+separation}`} stroke="#d8befc" strokeWidth="2" strokeDasharray="4 3"/>
    <text x="660" y={a-separation+7} className="wave-a">A</text>
    <text x="660" y={b+separation+7} className="wave-b">B</text>
    <g transform="translate(0 333)" strokeWidth="3">
      <path d="M94 0h45" stroke="#98e1ec"/><text x="151" y="8">A</text>
      <path d="M208 0h45" stroke="#d8befc" strokeDasharray="10 7"/><text x="265" y="8">B</text>
      <path d="M322 0h45" stroke="#ffd285"/><text x="379" y="8">Sum</text>
      <text x="634" y="8" textAnchor="end">10 m</text>
    </g>
  </Diagram>;
}

function Circuit({s}: {s:Settings}) {
  const glow = useId();
  const {lampPower,current} = circuit(s);
  const level = Math.sqrt(lampPower/14.4);
  const parallel = !!s.arrangement;
  return <Diagram title={`Two lamps in ${parallel?'parallel':'series'}. ${number(lampPower)} W each.`}
    caption={<><strong>{s.voltage} V · {number(current)} A total</strong> · {number(lampPower)} W per lamp. Filament glow represents electrical power.</>}>
    <defs>
      <radialGradient id={glow}>
        <stop stopColor="#fff1be" stopOpacity={level}/>
        <stop offset=".42" stopColor="#ffc266" stopOpacity={.86*level}/>
        <stop offset="1" stopColor="#e6903f" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <path d={parallel ?
      'M92 166V65H572V136 M572 224V295H92V194 M322 65V136 M322 224V295' :
      'M92 166V90H226 M314 90H436 M524 90H594V270H92V194'}
      stroke="#a5c9d4" strokeWidth="4" fill="none"/>
    {parallel && <g fill="#cdf1f5"><circle cx="322" cy="65" r="7"/><circle cx="322" cy="295" r="7"/></g>}
    <path d="M62 166H122 M76 194H108" stroke="#ecc58a" strokeWidth="6"/>
    <text x="136" y="189">{s.voltage} V</text>
    {(parallel?[[322,180],[572,180]]:[[270,90],[480,90]]).map(([x,y])=>
      <g key={x} transform={`translate(${x} ${y})`}>
        <circle r="82" fill={`url(#${glow})`}/>
        <circle r="44" stroke="#d2b277" strokeWidth="3" fill="none"/>
        <path d="M-31 -31L31 31M-31 31L31 -31" stroke="#ffd074" opacity={level*.7} strokeWidth="12"/>
        <path d="M-31 -31L31 31M-31 31L31 -31" stroke="#fff8d2" opacity={.5+level*.5} strokeWidth={3+level*4}/>
      </g>
    )}
  </Diagram>;
}

function Fall({s,progress}: {s:Settings;progress:number}) {
  const t=fallTime(s)*progress;
  const object=fallAt(s,t), vacuum=fallAt({...s,drag:0},t);
  // The ruler tracks the lower edge of each ball, including on touchdown.
  const lowerEdge=(distance:number)=> 80+220*Math.min(1,distance/s.height);
  const left=lowerEdge(object.distance),right=lowerEdge(vacuum.distance);
  return <Diagram title={`Falling objects after ${number(t)} s. Heights above ground ${number(Math.max(0,s.height-object.distance))} and ${number(Math.max(0,s.height-vacuum.distance))} metres.`}
    caption={<><strong>{number(t)} s elapsed</strong> · {number(object.speed)} m/s for the gold object. The cyan object falls in vacuum.</>}>
    <text x="155" y="30" textAnchor="middle">Your object</text>
    <text x="535" y="30" textAnchor="middle">Vacuum</text>
    <path d="M155 63V300M535 63V300" stroke="#617f8f" strokeWidth="2" strokeDasharray="5 7"/>
    <path d="M50 300H650" stroke="#bda36e" strokeWidth="2"/>
    <path d="M315 80V300" stroke="#88a4b3" strokeWidth="2"/>
    {[0,1,2,3,4].map(i=><g key={i} transform={`translate(315 ${300-55*i})`}>
      <path d="M-8 0H8" stroke="#88a4b3" strokeWidth="2"/>
      <text x="58" y="8" textAnchor="middle" className="ruler-label">{s.height*i/4}</text>
    </g>)}
    <text x="373" y="348" textAnchor="middle">m</text>
    <g className="drop-object" transform={`translate(155 ${left})`}>
      <circle cy="-17" r="17" fill="#eac17d"/>
      <path d="M0 0H136" stroke="#eac17d" strokeDasharray="4 5" strokeWidth="2"/>
      <path d="M132 0H160" stroke="#eac17d" strokeWidth="5"/>
    </g>
    <g className="drop-vacuum" transform={`translate(535 ${right})`}>
      <circle cy="-17" r="17" fill="#92d9e4"/>
      <path d="M0 0H-112" stroke="#92d9e4" strokeDasharray="4 5" strokeWidth="2"/>
      <path d="M-220 0H-200" stroke="#92d9e4" strokeWidth="5"/>
    </g>
  </Diagram>;
}

// The samples are evenly spaced in time. Intersect outgoing segments with
// the actual plot edges so an exit arrow follows the direction of motion.
function orbitExits(points:Point[]) {
  const exits = [];
  for(let i=1;i<points.length;i++){
    const p=points[i-1],q=points[i];
    if(p.x<0||p.x>700||p.y<0||p.y>360) continue;
    const dx=q.x-p.x,dy=q.y-p.y;
    const tx=q.x<0?-p.x/dx:q.x>700?(700-p.x)/dx:Infinity;
    const ty=q.y<0?-p.y/dy:q.y>360?(360-p.y)/dy:Infinity;
    const t=Math.min(tx,ty);
    if(t<=1) exits.push({x:p.x+t*dx,y:p.y+t*dy,angle:Math.atan2(dy,dx)*180/Math.PI});
  }
  return exits;
}

function Orbit({s,progress}: {s:Settings;progress:number}) {
  const result=useMemo(()=>orbit(s),[s]);
  const pts=useMemo(()=>result.points.map(p=>({x:350+p.x*100,y:180-p.y*100})),[result]);
  const i=Math.round(progress*(pts.length-1));
  const current=pts[i], passed=path(pts.slice(0,i+1));
  const exits=orbitExits(pts);
  const inFrame=current.y>=0 && current.y<=360 && current.x>=0 && current.x<=700;
  return <Diagram title={`${result.bound?'Bound orbit':'Unbound trajectory'}. ${number(progress*result.duration)} years elapsed. ${inFrame?'Planet in view.':'Planet outside this view.'}`}
    caption={<><strong>{result.bound?'Bound orbit':'Unbound trajectory'} · {number(progress*result.duration)} yr</strong> · eccentricity {number(result.e)}. Marks are {number(result.duration/20)} years apart. The dotted line shows the remaining path.{!inFrame && ' Planet outside view.'}</>}>
    <circle cx="350" cy="180" r="28" fill="#e9a143" opacity=".13"/>
    <circle cx="350" cy="180" r="13" fill="#ffda8d"/>
    <path d={path(pts.slice(i))} stroke="#91b7c8" strokeDasharray="2 7" strokeLinecap="round" strokeWidth="3" fill="none"/>
    <path d={passed} stroke="#89e5ef" strokeWidth="10" fill="none" opacity=".12"/>
    <path d={passed} stroke="#9debf2" strokeWidth="3.5" fill="none"/>
    {pts.map((p,k)=>k%10===0 && <circle key={k} cx={p.x} cy={p.y} r="4" fill={k<=i?'#d8fdff':'#abc6d4'}/>)}
    {exits.map((e,k)=><path key={k} className="orbit-exit" transform={`translate(${e.x} ${e.y}) rotate(${e.angle})`}
      d="M-1 0 -24 -11 -18 0 -24 11Z" fill="#eec989"/>)}
    <circle cx={current.x} cy={current.y} r="10" fill="#ffd381" stroke="#0d1b26" strokeWidth="3"/>
  </Diagram>;
}

export default function ModelVisual({id,s,extras,progress,onExtras,scaleOverride}:Props){
  switch(id) {
    case 'bridge': return <Beam s={s} scale={scaleOverride??bridgeVisualScale(s)}/>;
    case 'waves': return <Waves s={s} progress={progress}/>;
    case 'circuit': return <Circuit s={s}/>;
    case 'fall': return <Fall s={s} progress={progress}/>;
    case 'orbit': return <Orbit s={s} progress={progress}/>;
    case 'tiny-ai': return <ClassifierDiagram s={s} extras={extras} onExtras={onExtras}/>;
    case 'route': return <RouteDiagram s={s} extras={extras} progress={progress} onExtras={onExtras}/>;
    case 'retries': return <RetryDiagram s={s} progress={progress}/>;
  }
}
