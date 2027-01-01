import Link from 'next/link';
import StudyNavigation from '@/components/StudyNavigation';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import {collectionStudies} from '@/lib/art/collection-studies';
import {publicPageMetadata} from '@/lib/public-metadata';
import '../art-room.css';
import '../catalogue.css';

export const metadata=publicPageMetadata('/study/art/open-questions','Open Questions in Art History | The Art Room','Explore questions of attribution, dating, meaning and conservation, with the evidence and uncertainty made explicit.','/social/art-card');

const questions = [
  {
    heading:'Vermeer · what is being weighed?',
    readings:[
      ['Herbert Rudolph','Rudolph emphasized vanitas, a reflection on the fleeting value of earthly possessions.'],
      ['P. T. A. Swillens','Swillens saw the woman adjusting the balance. The gesture prepares the scales for use.'],
      ['Lawrence Gowing','Gowing associated the figure with the weighing of souls, a reading that draws the Last Judgment into the domestic scene.'],
    ],
    context:'The National Gallery of Art catalogue records these interpretations. What Vermeer intended remains open.',
    consequence:'The empty pans change the relation between domestic activity, wealth and the Last Judgment on the wall. Each reading must account for the visible pause before weighing.',
    url:collectionStudies['vermeer-05'].scholarship!.url,
    source:'NGA catalogue · attributed history of interpretation',
    work:'vermeer-05', link:'Read the work and its research limits',
  },
  {
    heading:'Leonardo · reserve, character and the portrait’s function',
    context:collectionStudies['leonardo-06'].scholarship!.text,
    consequence:'A description of a sitter as aloof can silently become a claim about her personality. The portrait’s possible marriage and Bembo contexts still require evidence beyond a facial expression.',
    url:collectionStudies['leonardo-06'].scholarship!.url,
    source:'Read the attributed NGA discussion',
    work:'leonardo-06', link:'Study both the portrait and its limitations',
  },
  {
    heading:'Magritte · a date that needs its source',
    readings:[
      ['Current MoMA record','The museum dates The False Mirror to Paris, 1929.'],
      ['Older references','Some accounts give 1928. What evidence underlies that date?'],
    ],
    context:'The two dates reveal a discrepancy in the catalogue record. Establishing a scholarly dispute would require further evidence.',
    consequence:'Chronology affects the work’s relation to other paintings, exhibitions and statements. Visual resemblance alone cannot settle a date. The study follows the holding institution and flags the discrepancy for review.',
    url:'https://www.moma.org/collection/works/78938', source:'Current MoMA object record',
  },
];

export default function Questions(){
  return <ArtRoomFrame>
    <StudyNavigation/>
    <nav className="art-trail"><Link href="/study/art">← Art Room</Link></nav>
    <section className="art-voices">
      <p className="art-kicker">DISAGREEMENT IS PART OF THE SCHOLARSHIP</p>
      <h1>What remains open?</h1>
      <p>What sits in Vermeer’s scales? How much can a portrait tell us about its sitter? Compare the published interpretations, then consider a different problem in the records for a painting by Magritte.</p>
      {questions.map((q,index)=>{
        const number=String(index+1).padStart(2,'0');
        return <article key={q.heading} className="art-dispute">
          <h2><span className="art-catalogue-no">{number}</span>{q.heading}</h2>
          <div>
            {q.readings&&<dl className="art-attributions">{q.readings.map(([name,text])=>
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            )}</dl>}
            <p>{q.context}</p>
            <a href={q.url} target="_blank" rel="noreferrer">{q.source}&#160;↗</a>
            {q.work&&<p><Link href={'/study/art/painting/'+q.work+'#research-unresolved'}>{q.link}&#160;→</Link></p>}
          </div>
          <aside>
            <h3><span className="art-catalogue-no" aria-hidden="true">{number}</span>Why the difference matters</h3>
            <p>{q.consequence}</p>
          </aside>
        </article>;
      })}
      <p>Other signature studies identify open questions in their research dossiers. Where a published opposing position has not been cited, the interface says so.</p>
    </section>
  </ArtRoomFrame>;
}
