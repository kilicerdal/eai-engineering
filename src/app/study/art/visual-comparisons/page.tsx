/* eslint-disable @next/next/no-img-element -- Individually credited public-domain reproductions. */
import Link from 'next/link';
import StudyNavigation from '@/components/StudyNavigation';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import pairs from '../../../../../data/art/research/visual-comparisons.json';
import {publicPageMetadata} from '@/lib/public-metadata';
import '../art-room.css';
import '../catalogue.css';

export const metadata=publicPageMetadata('/study/art/visual-comparisons','Visual Comparisons | The Art Room','Compare documented sketches, alternate versions and conservation states; see what changed and what the comparison can establish.','/social/art-card');

type Caption = {object:string; cue:string};
const captions:Record<string,[Caption,Caption]>={
  'paint-to-print':[
    {object:'Vincent van Gogh, The Potato Eaters, 1885 · Oil on canvas',cue:'Locate the lamp just left of center and the pouring pot on the right.'},
    {object:'Vincent van Gogh, Potato Eaters, 1885 · Lithograph',cue:'Track those same two objects across the reversal in the print.'},
  ],
  'bedroom-versions':[
    {object:'Vincent van Gogh, The Bedroom, 1888 · Oil on canvas',cue:'Trace the bed frame toward the far wall in the Amsterdam painting.'},
    {object:'Vincent van Gogh, The Bedroom, 1889 · Oil on canvas',cue:'Find the same edge in the Chicago painting. How does it direct your gaze?'},
  ],
  'nightwatch-margins':[
    {object:'Rembrandt van Rijn, The Night Watch, 1642 · Oil on canvas',cue:'Look at the distance between the company and the left edge.'},
    {object:'Gerrit Lundens, after Rembrandt, The Nightwatch, after 1642 · Oil on wood',cue:'Look for additional figures at that edge in the painted copy.'},
  ],
  'rouen-series':[
    {object:'Claude Monet, Rouen Cathedral, West Façade, 1894 · Oil on canvas',cue:'Start just inside the central arch and follow the cooler passages.'},
    {object:'Claude Monet, Rouen Cathedral, West Façade, Sunlight, 1894 · Oil on canvas',cue:'Return to the same arch. Where does the warmer paint interrupt its outline?'},
  ],
  'card-player-variants':[
    {object:'Paul Cézanne, The Card Players, 1890–92 · Oil on canvas',cue:'Follow the standing observer’s gaze toward the players.'},
    {object:'Paul Cézanne, The Card Players, c. 1894–95 · Oil on canvas',cue:'Measure the space between the two players against the width of the table.'},
  ],
};

function ReversalStudy({mirror}:{mirror:boolean}){
  return <svg className="art-meal-study" viewBox="0 0 170 66" role="img" aria-label={mirror?'Diagram B. The lamp is to the right of the pot.':'Diagram A. The lamp is to the left of the pot.'}>
    <g transform={mirror?'translate(170 0) scale(-1 1)':undefined} stroke="currentColor" fill="none" strokeWidth="1.4">
      <path d="M76 0v11m-11 6q10-12 22 0ZM72 17q-4 10 4 10t4-10M23 54l24-14h79l20 14Zm0 3h123M38 57v8m95-8v8"/>
      <path d="M76 27L38 50h76Z" fill="#b89148" fillOpacity=".14" strokeDasharray="2 4" strokeWidth=".7"/>
      <path d="M113 32h10l-1 4q8 9-4 9t-4-9Zm-1 5-7-2 6 7m13-5q9-3 1 5" fill="#ede3ce"/>
      <ellipse cx="69" cy="45" rx="13" ry="2.7"/>
    </g>
  </svg>;
}

export default function Comparisons(){
  return <ArtRoomFrame>
    <StudyNavigation/>
    <nav className="art-trail"><Link href="/study/art">← Art Room</Link></nav>
    <section className="art-visual-comparisons">
      <p className="art-kicker">FIVE CAREFULLY IDENTIFIED PAIRS</p>
      <h1>What changes when a work changes?</h1>
      <p>Related versions, a contemporary copy and a translation into print. Every displayed reproduction has an individual public-domain record. Neither a copy nor a later version is presented as a technical scan or proof of the artist’s exact intentions.</p>
      {pairs.map(p=><article key={p.id} id={p.id}>
        <h2>{p.title}</h2>
        <div className="art-version-images">
          {[p.left,p.right].map((x,i)=>{
            const label=i?'B':'A';
            const caption=captions[p.id][i];
            return <figure key={x.image}>
              <img src={x.image} width={x.width} height={x.height} alt={caption.object} loading="lazy"/>
              <figcaption>
                <div className="art-object-record">
                  <span className="art-pair-key">{label}</span>
                  <span>{caption.object}<small>{x.credit.startsWith('Digital reproduction')?x.credit.split(' · ')[0]:x.credit.split(' · ').at(-1)}</small></span>
                </div>
                <div className="art-image-terms">{x.rights} · <a href={x.record} target="_blank" rel="noreferrer">Image record ↗</a> · <a href={x.licenseUrl} target="_blank" rel="noreferrer">Reuse terms ↗</a></div>
              </figcaption>
            </figure>;
          })}
        </div>
        {p.id==='paint-to-print'&&<p className="art-small">Schematic views of the lamp, table and pot</p>}
        <div className="art-pair-commentary">
          {captions[p.id].map(({cue},i)=><div key={cue}>
            {p.id==='paint-to-print'&&<ReversalStudy mirror={i===1}/>}
            <p><span className="art-pair-key">{i?'B':'A'}</span>{cue}</p>
          </div>)}
        </div>
        <p>{p.text}</p>
        <p className="art-small"><strong>Limit of the comparison.</strong> {p.limit}</p>
        <a href={p.source} target="_blank" rel="noreferrer">Institutional context ↗</a>
      </article>)}
    </section>
  </ArtRoomFrame>;
}
