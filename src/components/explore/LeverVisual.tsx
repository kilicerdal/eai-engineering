import {useId} from 'react';
import {BEAM_LENGTH,LOAD_LIFT,calculateLever,formatLever,leverControls,type LeverSettings} from '@/lib/explore-lever';
import './LeverVisual.css';

const effortInk='#f2cb87', loadInk='#98d0d5';
const scale=160, startX=160, beamY=210;
const beamX=(meters:number)=>startX+meters*scale;
const {min,max,step}=leverControls.pivot;
const ticks=Array.from({length:Math.round((max-min)/step)+1},(_,i)=>min+i*step);

export function PivotScale({value}:{value:number}){
  return <div aria-hidden="true" className="lever-diagram-ruler">
    {ticks.map((position,i)=><i key={i} className={Math.abs(position-value)<step/2?'lever-diagram-active':undefined}/>)}
  </div>;
}

type Point={x:number;y:number};
function ForceArrow({at,force,pixelsPerNewton,load=false}:{
  at:Point;force:number;pixelsPerNewton:number;load?:boolean;
}){
  const length=force*pixelsPerNewton, tip=at.y-14, head=Math.min(16,length*.52);
  const tone=load?loadInk:effortInk;
  return <g fill={tone} stroke={tone}>
    <path d={`M${at.x} ${tip-length}v${length}`} strokeWidth="4" data-force={load?'load':'effort'}/>
    <path d={`M${at.x} ${tip}l${-head*.68} ${-head}h${head*1.36}Z`} stroke="none"/>
    <circle cx={at.x} cy={at.y} r="6"/>
    <text x={at.x+(load?-20:20)} y={tip-length/2} textAnchor={load?'end':'start'} stroke="none" fontSize="23">
      {formatLever(force)} N
    </text>
  </g>;
}

function Arm({at,pivotX,distance,load=false}:{at:Point;pivotX:number;distance:number;load?:boolean}){
  const tone=load?loadInk:effortInk;
  // A short arm has no room between its end marks. Place its value above the arrow.
  const compact=Math.abs(at.x-pivotX)<80;
  return <g stroke={tone} strokeWidth="2" fill={tone}>
    <line x1={at.x} x2={pivotX} y1="148" y2="148"/>
    <line x1={at.x} x2={at.x} y1="141" y2={at.y} strokeDasharray="4 5" opacity=".67"/>
    <text x={compact?at.x:(at.x+pivotX)/2} y={compact?35:134} stroke="none" textAnchor="middle" fontSize="24">
      {formatLever(distance,1)} m
    </text>
  </g>;
}

export default function LeverVisual({settings,lifted}:{settings:LeverSettings;lifted:boolean}){
  const uid=useId(),m=calculateLever(settings),pivotX=beamX(settings.pivot);
  const angle=lifted?Math.asin(LOAD_LIFT/m.loadArm):0;
  const point=(position:number)=>({
    x:pivotX+(position-settings.pivot)*scale*Math.cos(angle),
    y:beamY+(position-settings.pivot)*scale*Math.sin(angle),
  });
  const load=point(settings.loadPosition),effort=point(settings.effortPosition);
  const pixelsPerNewton=135/Math.max(m.effortForce,m.weight);
  const stoneWidth=Math.min(76,2*(pivotX-load.x-12));
  const supportWidth=Math.min(38,(pivotX-load.x)/2);

  return <figure className="explore-visual lever-diagram-figure">
    <svg viewBox="0 0 960 534" role="img" aria-labelledby={`${uid}-title ${uid}-description`}>
      <title id={`${uid}-title`}>Interactive ideal lever</title>
      <desc id={`${uid}-description`}>A {settings.mass} kilogram load weighing {formatLever(m.weight)} newtons is left of a pivot at {settings.pivot} metres. Downward effort is applied on the right at {settings.effortPosition} metres. Required effort: {formatLever(m.effortForce)} newtons. {lifted?'The geometric illustration shows a 10 centimetre load lift.':'The beam is shown level at the balance threshold.'}</desc>
      <defs>
        <linearGradient id={`${uid}-beam`} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#f5d79c"/><stop offset="1" stopColor="#97754a"/>
        </linearGradient>
        <linearGradient id={`${uid}-stone`} x1="0" x2="1">
          <stop stopColor="#537c83"/><stop offset="1" stopColor="#233c4d"/>
        </linearGradient>
      </defs>
      <g className="explore-diagram-grid" aria-hidden="true">
        {[30,90,150,210,270,330,390,450].map(y=><line key={y} x1="60" x2="900" y1={y} y2={y}/>)}
        {[0,1,2,3,4].map(i=><line key={i} y1="24" y2="466" x1={beamX(i)} x2={beamX(i)}/>)}
      </g>
      <Arm at={load} pivotX={pivotX} distance={m.loadArm} load/>
      <Arm at={effort} pivotX={pivotX} distance={m.effortArm}/>
      <line x1={pivotX} x2={pivotX} y1="141" y2="475" stroke={effortInk} opacity=".6" strokeDasharray="5 6" strokeWidth="2"/>
      <path d={`M${pivotX} ${beamY+8}l${-supportWidth} 64h${supportWidth*2}Z`} fill="#263e4d" stroke="#d4b178" strokeWidth="2"/>
      <g transform={`rotate(${angle*180/Math.PI} ${pivotX} ${beamY})`} className="explore-beam-group">
        <rect x={startX} y={beamY-7} width={BEAM_LENGTH*scale} height="14" rx="7" fill={`url(#${uid}-beam)`}/>
      </g>
      <circle cx={pivotX} cy={beamY} r="11" fill="#061722" stroke="#edd49d" strokeWidth="3"/>
      <g className="explore-load">
        <line x1={load.x} x2={load.x} y1={load.y} y2={load.y+17} stroke={loadInk} strokeWidth="3"/>
        <rect x={load.x-stoneWidth/2} y={load.y+17} width={stoneWidth} height={Math.min(stoneWidth,65)} rx="6" fill={`url(#${uid}-stone)`} stroke={loadInk}/>
        <text x={load.x} y={load.y+(stoneWidth<66?109:56)} fill="#e6eeed" fontSize="22" textAnchor="middle">{settings.mass} kg</text>
        <text x={load.x} y={load.y+(stoneWidth<66?137:112)} fill={loadInk} textAnchor="middle" fontSize="21">Load</text>
      </g>
      <ForceArrow at={load} force={m.weight} pixelsPerNewton={pixelsPerNewton} load/>
      <ForceArrow at={effort} force={m.effortForce} pixelsPerNewton={pixelsPerNewton}/>
      <g fill="#a8c4cd" fontSize="22">
        <line x1={startX} x2={beamX(BEAM_LENGTH)} y1="475" y2="475" stroke="#87b5c0"/>
        {ticks.map((v,i)=><line key={i} x1={beamX(v)} x2={beamX(v)} y1="475" y2={i%5===0?455:465} stroke="#9ac2cb" strokeWidth="2"/>)}
        <path d={`M${pivotX} 475l-9 -19h18Z`} fill={effortInk}/>
        <text x={startX} y="512">0 m</text>
        <text x={pivotX} y="512" textAnchor="middle" fill={effortInk}>Pivot · {formatLever(settings.pivot,1)} m</text>
        <text x={beamX(BEAM_LENGTH)} y="512" textAnchor="end">4 m beam</text>
      </g>
    </svg>
    <figcaption>Both arrows point down. Their lengths compare the load weight on the left with the required effort on the right, using the same scale for this setup.</figcaption>
  </figure>;
}
