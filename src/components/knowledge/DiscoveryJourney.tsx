import 'server-only';
import {DiscoveryArt, Plate} from './Illustrations';
import EvidenceViewer from './EvidenceViewer';

type Frame = [label:string, section:string, description:string, detail:string];
const journeys: Record<string,{tone:string; steps:[Frame,Frame,Frame]}> = {
  antikythera: {
    tone:'#754627',
    steps:[
      ['Fragment','wreck','A broken bronze fragment with a partial toothed wheel.',
        'Divers recovered a corroded object near Antikythera in 1901. A toothed wheel offered a clue to what lay inside.'],
      ['X-ray','fragments','Two gears emerge beneath the corroded surface.',
        'X-ray scans revealed hidden teeth and inscriptions. Those details constrained how the surviving parts could fit together.'],
      ['Model','function','Linked gears drive a pointer around a dial. The arrangement is illustrative.',
        'Gear ratios could turn repeated motion into a calendar of celestial cycles. Missing pieces leave room for different reconstructions.'],
    ],
  },
  penicillin:{
    tone:'#1c655a',
    steps:[
      ['Plate','observation','A ring around the central mould is clear of bacterial growth.',
        'In 1928 Fleming noticed a gap. Bacteria grew across the plate but left a clear ring around the mould.'],
      ['Tests','oxford','An arrow leads from the plate to a record of experimental observations.',
        'The Oxford team asked a harder question. Could the effect extend to a living organism? Animal evidence in 1940 supported clinical investigation.'],
      ['Supply','supply','Only a small amount remains at the bottom of a medicine vial.',
        'Early clinical work exposed another limit. A patient could show improvement while the team still lacked enough penicillin to continue treatment.'],
    ],
  },
  light:{
    tone:'#504478',
    steps:[
      ['Emission','puzzle','Light hits a surface and an electron leaves it.',
        'Light could release electrons from a surface. What determined the energy of the fastest electrons?'],
      ['Threshold','threshold','Several low-frequency rays hit the same surface. No electron emerges.',
        'In the single-photon model, each photon must supply enough energy to free an electron. More photons below that threshold cannot make up the difference.'],
      ['Graph','measurement','Above a threshold frequency, maximum electron energy rises along a straight line. This shows the prediction.',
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
      ['Antenna','antenna','A horn antenna receives a persistent microwave signal.',
        'Penzias and Wilson checked their antenna for interference. A faint signal persisted whichever way they looked.'],
      ['Sky','interpretation','The sky shows an almost uniform background.',
        'That near-uniform glow matched a prediction from a hot early universe. The Princeton group connected the observation to the theory.'],
      ['Variations','cobe','Exaggerated spots indicate minute differences in temperature across the sky. Their positions are illustrative.',
        'COBE later detected tiny temperature differences across the sky. The exaggerated patches here suggest how those early variations could seed later structure.'],
    ],
  },
};

export default function DiscoveryJourney({kind,compact}:{kind:string;compact:boolean}) {
  const {tone,steps}=journeys[kind];
  const render=(phase:number)=><Plate tone={tone} description={steps[phase][2]}>
    <DiscoveryArt kind={kind} phase={phase}/>
  </Plate>;
  if(compact) return <figure className="kn-figure kn-figure-compact">{render(kind==='light'?0:2)}</figure>;
  return <EvidenceViewer key={kind} steps={steps.map(([label,section,,detail],phase)=>({
    label,section,detail,illustration:render(phase),
  }))}/>;
}
