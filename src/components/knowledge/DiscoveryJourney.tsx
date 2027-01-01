import 'server-only';
import {DiscoveryArt, Plate} from './Illustrations';
import EvidenceViewer from './EvidenceViewer';

type Frame = [label:string, section:string, description:string, detail:string];
const journeys: Record<string,{tone:string; steps:[Frame,Frame,Frame]}> = {
  antikythera: {
    tone:'#754627',
    steps:[
      ['Fragment','wreck','A magnified detail shows the teeth along the broken edge of a bronze wheel.',
        'Divers recovered a corroded object near Antikythera in 1901. A toothed wheel offered a clue to what lay inside.'],
      ['X-ray','fragments','Two gears emerge inside the faint outline of the fragment. The larger gear shares the original hub.',
        'X-ray scans revealed hidden teeth and inscriptions. Those details constrained how the surviving parts could fit together.'],
      ['Model','function','A surviving arc in solid gold anchors the reconstruction. Dashed outlines show a proposed dial and pointer.',
        'Gear ratios could turn repeated motion into a calendar of celestial cycles. Missing pieces leave room for different reconstructions.'],
    ],
  },
  penicillin:{
    tone:'#1c655a',
    steps:[
      ['Plate','observation','A ring around the central mould is clear of bacterial growth.',
        'In 1928 Fleming noticed a gap. Bacteria grew across the plate but left a clear ring around the mould.'],
      ['Tests','oxford','A specimen outline on a sheet marked Oxford, 1940, represents the move to animal studies.',
        'The Oxford team asked a harder question. Could the effect extend to a living organism? Animal evidence in 1940 supported clinical investigation.'],
      ['Supply','supply','Only a small amount remains at the bottom of a medicine vial.',
        'Early clinical work exposed another limit. A patient could show improvement while the team still lacked enough penicillin to continue treatment.'],
    ],
  },
  light:{
    tone:'#504478',
    steps:[
      ['Emission','puzzle','Incoming light reaches a metal surface. An electron escapes.',
        'Light could release electrons from a surface. What determined the energy of the fastest electrons?'],
      ['Threshold','threshold','Several low-frequency rays hit the metal surface. No electron emerges.',
        'In the single-photon model, each photon must supply enough energy to free an electron. More photons below that threshold cannot make up the difference.'],
      ['Graph','measurement','A ring marks the threshold frequency where maximum electron kinetic energy starts to rise along a straight line.',
        'Einstein’s equation predicted a linear rise in maximum energy with frequency above threshold. Millikan’s measurements supported that relationship.'],
    ],
  },
  'plate-tectonics':{
    tone:'#22545c',
    steps:[
      ['Ridge','ocean','A ridge rises in the middle of the ocean floor.',
        'Mapping the ocean floor revealed a linked system of underwater mountain ranges. What could build ridges on that scale?'],
      ['Stripes','ocean','The dark and light bands on each side of the ridge mirror one another.',
        'Surveys found matching magnetic stripes on either side of ridges. As lava cooled, it recorded the direction of Earth’s magnetic field.'],
      ['Motion','synthesis','New crust forms at the ridge and arrows point away to both sides.',
        'New crust forming at a ridge and moving outward could explain the paired bands. Continental drift became part of a wider theory of moving plates.'],
    ],
  },
  'cosmic-background':{
    tone:'#1a4a82',
    steps:[
      ['Antenna','antenna','Microwaves enter the wide mouth of a horn antenna and travel to a pickup at the narrow end.',
        'Penzias and Wilson checked their antenna for interference. A faint signal persisted whichever way they looked.'],
      ['Sky','interpretation','The sky shows an almost uniform background.',
        'That near-uniform glow matched a prediction from a hot early universe. The Princeton group connected the observation to the theory.'],
      ['Variations','cobe','A mottled sky in cooler blues and warmer oranges illustrates tiny temperature variations with exaggerated contrast.',
        'COBE later detected tiny temperature differences across the sky. The exaggerated patches here suggest how those early variations could seed later structure.'],
    ],
  },
};

const photonSymbols=[
  'M2 6L13 15M7 5L15 11M2 18H22M14 15L20 6M15 7L20 6L21 11',
  'M2 16H22M12 3V21M2 10H9M6 7L9 10L6 13M15 10H16M19 10H20',
  'M3 3V20H22M6 17L20 4M7 9V17',
];

function LightLabels({emission}:{emission:boolean}) {
  return <g className="kn-light-labels">
    <text x="50" y="60">{emission?'Incoming light':'Below threshold'}</text>
    <text x="300" y="321" textAnchor="middle">Metal surface</text>
    {emission
      ? <><text x="605" y="150" textAnchor="end">Escaping</text>
          <text x="605" y="179" textAnchor="end">electron</text>
          <path d="M521 78V114H556V124" stroke="#fff1c9"/></>
      : <><text x="604" y="96" textAnchor="end">No electron</text>
          <text x="604" y="125" textAnchor="end">escapes</text></>}
  </g>;
}

function DiagramKey({kind,phase}:{kind:string;phase:number}) {
  if(kind==='antikythera' && phase===2) return <div className="kn-layer-key">
    {['Surviving edge','Proposed dial and pointer'].map((label,i)=>
      <span key={label}><svg viewBox="0 0 18 12" aria-hidden="true" style={{border:0}}>
        <path d="M0 6H18" stroke={i?'#83c8bf':'#edbd76'} strokeWidth={i?2:4} strokeDasharray={i?'4 3':undefined}/>
      </svg>{label}</span>)}
  </div>;
  if(kind==='cosmic-background' && phase===2) return <div className="kn-layer-key">
    <span>Cooler <i aria-hidden="true" style={{width:'4rem',height:10,background:'linear-gradient(90deg,#0d3873,#2b8ab3,#8ac9bf,#f7c46e,#cc4f29)'}}/> Warmer</span>
    <span>Illustrative map · Exaggerated contrast</span>
  </div>;
  if(kind!=='plate-tectonics') return null;
  return <div className="kn-layer-key">
    {(['Water','Crust','Rising material'] as const).map((name,index)=>
      <span key={name}><svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
        <rect width="22" height="14" fill={['url(#kn-depth)','url(#kn-hatch)','#e58b63'][index]}/>
      </svg>{name}</span>)}
  </div>;
}

export default function DiscoveryJourney({kind,compact}:{kind:string;compact:boolean}) {
  const {tone,steps}=journeys[kind];
  const render=(phase:number)=><Plate tone={tone} description={steps[phase][2]}>
    <DiscoveryArt kind={kind} phase={phase}/>
    {!compact && kind==='light' && phase<2 && <LightLabels emission={phase===0}/>}
  </Plate>;
  if(compact) return <figure className="kn-figure kn-figure-compact">{render(kind==='light'?0:2)}</figure>;
  return <EvidenceViewer key={kind} steps={steps.map(([label,section,,detail],phase)=>({
    label,section,detail,illustration:render(phase),
    keyAbove:<DiagramKey kind={kind} phase={phase}/>,
    annotation:kind==='plate-tectonics' && phase===1 &&
      <span className="kn-match-key"><span aria-hidden="true">◇　◇</span> The diamonds mark bands formed at the same time.</span>,
    icon:kind==='light' && <svg aria-hidden="true" className="kn-light-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={photonSymbols[phase]}/>
    </svg>,
  }))}/>;
}
