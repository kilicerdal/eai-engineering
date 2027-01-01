import Link from 'next/link';
import ArtPaperConnectionImage from './ArtPaperConnectionImage';
import connections from '../../../data/art/research/paper-connections.json';
import acquisition from '../../../data/art/research/on-paper-acquisition.json';
import {artPaintings} from '@/lib/art/collection';
// Keep the symbols tied to catalogue entries so edits to the prose cannot change their meaning.
const relationshipMarks:Record<string,string[]>={
  versions:['leonardo-rocks-paris','leonardo-rocks-london','raphael-family-rome','degas-barre'],
  shared:['raphael-family-vienna','rembrandt-leonardo','raphael-lucretia-painting','raphael-lucretia-print'],
};
function RelationshipMark({id}:{id:string}){
  return <svg aria-hidden="true" viewBox="0 0 44 32" fill="none" stroke="currentColor" strokeWidth="1.45">
    {relationshipMarks.versions.includes(id)?
      <path d="M2 5h16v22H2ZM26 5h16v22H26ZM5 22l6-9 4 4M29 20l4-4 6 6"/>:
      relationshipMarks.shared.includes(id)?
      <path d="M3 12h8v8H3ZM11 16C21 16 18 6 30 6M11 16C21 16 18 26 30 26M30 2h10v8H30ZM30 22h10v8H30Z"/>:
      <path d="M2 11h8v10H2ZM14 11L23 5M14 21l9 6M26 3h16v26H26ZM29 24l5-7 5 5"/>}
  </svg>;
}

export default function ArtPaperConnections(){return <section className="art-paper-connections" aria-labelledby="paper-connections-heading"><h2 id="paper-connections-heading">An idea changes its setting.</h2><p>Twelve documented connections with paintings, followed by three connections across pastel, engraving, sculpture and architecture. A shared design may mean preparation, workshop execution or a later response. Each relationship is identified rather than treated as the same kind of influence.</p><p>Open one encounter. Institutional links provide the source images when we do not host a cleared reproduction. These comparisons do not add objects to your saved painting catalog.</p>{connections.map(c=>{const sheet=acquisition.records.find(s=>s.id===c.sheet),painting=artPaintings.find(p=>p.id===c.catalog);return <details key={c.id} id={'connection-'+c.id} className="art-paper-connection"><summary>
  <RelationshipMark id={c.id}/><span>{c.title}</span>
  <small>{c.relationship}</small>
</summary><div className="art-paper-connection-layout">{sheet&&<figure><ArtPaperConnectionImage id={sheet.id} source={sheet.source} image={sheet.image} width={sheet.width} height={sheet.height} alt={sheet.title+' · '+sheet.maker}/><figcaption>{sheet.title}<br/>{sheet.maker} · {sheet.medium}<br/>{sheet.credit} · {sheet.rights}<br/><Link href={'/study/art/on-paper#'+sheet.id}>Read this sheet’s full account →</Link></figcaption></figure>}<div><p className="art-kicker">{c.medium}</p><h3>{c.target}</h3><h4>What is documented</h4><p>{c.documented}</p><h4>A comparison to make</h4><p>{c.looking}</p><h4>What this connection does not establish</h4><p>{c.limit}</p>{painting&&<><figure><ArtPaperConnectionImage id={painting.id} source={painting.imageSource} image={painting.image} width={painting.width} height={painting.height} alt={painting.alt} contentNote={painting.contentNote}/><figcaption>{painting.title} · {painting.credit} · {painting.rights}</figcaption></figure><Link href={'/study/art/painting/'+painting.id}>Open the retained painting study →</Link></>}<p><a href={c.source} target="_blank" rel="noreferrer">Institutional evidence and source images ↗</a></p><p className="art-small">Relationship checked {c.checked}. Looking questions are editorial interpretations, not attributed museum findings.</p></div></div></details>})}</section>}
