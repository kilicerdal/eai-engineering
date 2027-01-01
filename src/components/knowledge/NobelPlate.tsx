import 'server-only';
import {fieldTone} from './FieldSeal';
import type { Story } from '@/lib/knowledge/story-types';
import {AwardArt, Plate} from './Illustrations';
import DiscoveryJourney from './DiscoveryJourney';
import ScientificFigure from './ScientificFigure';

// The frontispieces are visual metaphors. Keep the annotated schematics available separately.
const titles: Record<string, string> = {
  antikythera: 'The geometry of a lost machine',
  'plate-tectonics': 'A seam in the ocean floor',
  'cosmic-background': 'A sky of ancient light',
  light: 'Light crossing a threshold',
  penicillin: 'The empty circle',
  'penicillin-award': 'A clearing in the field',
  'light-award': 'Light at the threshold',
  'radium-award': 'A trace in the ore',
  'morrison-award': 'Voices across the page',
  'education-award': 'An open door',
  'field-experiment-award': 'Two paths through the same question',
  'gravitational-waves-award': 'An echo across spacetime',
  'quantum-entanglement-award': 'A pair at a distance',
  'mrna-award': 'A message in transit',
  'crispr-award': 'A break in the pattern',
  'lithium-battery-award': 'Passage between layers',
  'protein-structure-award': 'The shape of a sequence',
  'han-kang-award': 'A branch through winter',
  'ernaux-award': 'The years in layers',
  'hidankyo-award': 'A paper crane for peace',
  'ican-award': 'Many strands, one voice',
  'goldin-award': 'A longer view of work',
  'institutions-award': 'What holds up the roof',
};

const descriptions: Record<string,string> = {
  'gravitational-waves-award': 'Two black holes orbit above an illustrative gravitational wave that rises in frequency.',
  'quantum-entanglement-award': 'Two angled measuring devices face a common source of photon pairs.',
  'light-award': 'A light wave reaches a surface and an electron leaves it.',
  'radium-award': 'Ore, a flask and a radiating point suggest the separation of a trace element.',
  'penicillin-award': 'A clear zone around mould inside a culture plate.',
  'lithium-battery-award': 'A pale porous separator sits between two layered electrodes. The small plus signs mark lithium ions. A wire connects the electrodes outside the cell.',
  'mrna-award': 'A single winding RNA strand crosses the outline of a delivery particle.',
  'crispr-award': 'A cut marks a site on a stylized DNA helix.',
  'protein-structure-award': 'One gold ribbon folds over and under itself to suggest a protein structure.',
  'morrison-award': 'Threads of different colours and weights rise like voices from the binding of an open book.',
  'han-kang-award': 'A single sharp twig cuts across bare branches in layers of winter light.',
  'ernaux-award': 'Three imagined snapshots of a window, a coffee cup and a streetlamp suggest a life remembered in fragments.',
  'education-award': 'An open book fills a school doorway.',
  'hidankyo-award': 'A folded paper crane represents the survivors’ call for peace.',
  'ican-award': 'A network of campaigners surrounds a treaty document.',
  'goldin-award': 'A U-shaped pattern suggests the historical change in women’s market work. The curve is illustrative.',
  'institutions-award': 'A row of pillars supports a public building.',
  'field-experiment-award': 'A group splits into two branches for comparison.',
};

export default function NobelPlate({story, compact=false}: {story:Story; compact?:boolean}) {
  const {visual:kind,award}=story;
  const title=titles[kind];
  if(!title) return <ScientificFigure kind={kind} compact={compact}/>;
  return <>
    {award && kind==='light-award' && !compact ? <figure className="kn-figure kn-prize-dates">
      <dl>
        <div><dt>Prize year</dt><dd>{award.year}</dd></div>
        <div><dt>Recognition</dt><dd>1922</dd></div>
      </dl>
      <blockquote>“{award.citation}”</blockquote>
      <figcaption><a href={'#source-'+award.sourceId}>Nobel Prize in Physics · Official motivation ↓</a></figcaption>
    </figure> : award?<figure className={'kn-figure'+(compact?' kn-figure-compact':'')}>
      <Plate tone={fieldTone(award.field)} description={descriptions[kind]} year={award.year}>
        <AwardArt kind={kind}/>
      </Plate>
      {!compact&&<figcaption><em>{title}</em><span>Conceptual illustration</span></figcaption>}
    </figure>:<DiscoveryJourney kind={kind} compact={compact}/>}
    {!compact&&<details className="nobel-diagram"><summary>{kind==='penicillin-award'?'Compare the three contributions':'See the annotated figure'}</summary><ScientificFigure kind={kind}/></details>}
  </>;
}
