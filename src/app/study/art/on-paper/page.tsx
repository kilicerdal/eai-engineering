import {WorkingTableLinks} from '@/components/art/ArtWorkingTable';
import {sheetMinutes} from '@/lib/art/reading-time';
import Link from 'next/link';
import {ArtThumbnail} from '@/components/art/ArtCollection';
import ArtPaperFinder,{ArtPaperCloseButton,ArtPaperSelectionNav} from '@/components/art/ArtPaperFinder';
import ArtVitruvianEntrance from '@/components/art/ArtVitruvianEntrance';
import ArtPaperResume from '@/components/art/ArtPaperResume';
import {paperContentNote} from '@/lib/art/paper-viewing';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import ArtPaperObjectViewer from '@/components/art/ArtPaperObjectViewer';
import ArtObservationNotebook from '@/components/art/ArtObservationNotebook';
import ArtPaperStudy from '@/components/art/ArtPaperStudy';
import {paperStudies,paperPractices} from '@/lib/art/paper';
import notebooks from '../../../../../data/art/research/notebook-encounters.json';
import acquisition from '../../../../../data/art/research/on-paper-acquisition.json';
import type {ArtPainting} from '@/lib/art/collection';
import '../art-room.css';
import {publicPageMetadata} from '@/lib/public-metadata';
export const metadata=publicPageMetadata('/study/art/on-paper','Drawings and Working Process | The Art Room','Study drawings, sketches and works on paper through materials, revisions, copies and documented relationships to finished works.','/social/art-card');
const groups=[['leonardo','Leonardo da Vinci'],['michelangelo','Michelangelo and his legacy'],['raphael','Raphael and an attributed sheet'],['rembrandt','Rembrandt'],['degas','Edgar Degas'],['kollwitz','Käthe Kollwitz']];
const routes=[{title:'One page, several decisions',ids:['leonardo-paper-1','rembrandt-paper-2','raphael-paper-3'],text:'Look for the spaces between figures. Which ones seem to share a scene, and which might be separate studies?'},{title:'Material makes a difference',ids:['degas-paper-4','michelangelo-paper-2','kollwitz-paper-2'],text:'Compare white marks on gray paper, red chalk and an etched line. Where do the edges soften?'},{title:'What can a name establish?',ids:['michelangelo-paper-3','raphael-paper-4','rembrandt-paper-3'],text:'Read the credit on each sheet. How does a school attribution differ from an uncertain name or an artist studying another’s work?'}];
const displayTitles:Record<string,string>={
 'leonardo-paper-1':'Virgin and Child · composition studies',
 'leonardo-paper-2':'Head of the Virgin',
 'leonardo-paper-3':'Head of a man in profile',
 'michelangelo-paper-1':'Tomb of Pope Julius II',
 'raphael-paper-2':'Madonna and Child with Saint John',
};
const paperSummaries=acquisition.records.map(r=>({id:r.id,title:r.title,maker:r.maker,artist:r.artist,medium:r.medium}));
function sheetObject(r: typeof acquisition.records[number]): ArtPainting {
  const s = paperStudies[r.id];
  return {...r,index:r.index,title:r.title,date:r.date||'Undated',era:'',location:r.artist==='kollwitz'?'The Cleveland Museum of Art':'The Metropolitan Museum of Art',imageSource:r.source,commonsTitle:'',alt:r.id==='kollwitz-paper-1'?'Paired collection photograph: Kollwitz’s standing woman on the front (recto), left; child studies on the reverse (verso), right':`${r.title} · ${r.maker} · whole photographed sheet`,story:s.observation,how:s.process,details:s.prompts.map(x=>x.text),question:s.prompts[0].text,sources:s.sources,contentNote:paperContentNote(r.id),workType:r.classification.toLowerCase().includes('print')?'print':'drawing'};
}

export default function OnPaper(){return <ArtRoomFrame className="art-on-paper">
  <Link className="paper-back" href="/study/art#collection">← Back to the collection</Link>
  <header className="art-paper-intro art-drawing-entrance">
    <div className="art-drawing-entrance-copy">
      <p className="art-kicker">DRAWINGS, PRINTS &amp; WORKING PROCESS</p>
      <h1>A line can become<br/><em>a world.</em></h1>
      <p className="art-drawing-lead">Follow a line around a shoulder. Where does it grow faint, change direction or start again?</p>
      <div className="art-paper-actions">
        <a className="art-primary" href="#paper-routes">Explore drawings ↓</a>
        <a href="#paper-finder">Find a sheet ↓</a>
      </div>
      <dl className="art-paper-counts">
        <div><dt>Artist groups</dt><dd>{groups.length}</dd></div>
        <div><dt>Drawings &amp; mixed media</dt><dd>21</dd></div>
        <div><dt>Prints</dt><dd>3</dd></div>
      </dl>
      <details>
        <summary>How to use this room</summary>
        <p>A drawing can test a possibility, study another artist, preserve a design or stand as a finished work. These 24 works on paper invite you to distinguish what is visible from what is documented.</p>
        <p>Choose a short route or an artist. Open one sheet to see its full proportions, inspect a detail and read its process account. Ten additional Picasso studies are available below.</p>
        <p>A loose line alone cannot tell us how fast the artist worked. An unfinished passage may be intentional. Each account identifies sources for the sequence of marks and flags school, “after” and uncertain attributions.</p>
        <p>These are original editorial looking accounts supported by institutional object records, not independent specialist attribution reports. Consult the linked institutional records for attribution and display updates.</p>
      </details>
    </div>
    <ArtVitruvianEntrance/>
  </header>
  <section id="picasso" className="art-picasso-door" aria-labelledby="picasso-door-title"><div><p className="art-kicker">PICASSO · TEN FOCUSED STUDIES</p><h2 id="picasso-door-title">How much can a line say?</h2><p>Follow a line through the animals and portraits, then see how Picasso used it in <cite>Guernica</cite> and the Minotaur studies.</p><p className="art-small">Compare eleven states of <cite>The Bull</cite>. Open the museum images alongside the essays.</p></div><Link className="art-primary" href="/study/art/on-paper/picasso">Explore Picasso’s studies →</Link></section><ArtPaperResume titles={Object.fromEntries(acquisition.records.map(r=>[r.id,r.title]))}/><p><Link href="/study/art/on-paper/connections">Follow a drawing into a later work →</Link></p><details id="working-tables">
    <summary>Artists’ working tables</summary>
    <p>Choose an artist to see two drawings beside a painting.</p>
    <WorkingTableLinks/>
  </details>
  <section aria-labelledby="paper-routes"><h2 id="paper-routes">Three short ways to begin.</h2><div className="art-hub-cards">{routes.map((r,i)=><article key={r.title}><p className="art-kicker">ROUTE 0{i+1} · {r.ids.length} SHEETS</p><h3>{r.title}</h3><p>{r.text}</p><ol className="art-route-sheets">
  {r.ids.map(id => {
    const sheet = acquisition.records.find(entry => entry.id === id)!;
    return <li key={id}>
      <a href={'#'+id}>
        <span className="sheet-preview" aria-hidden="true"><ArtThumbnail painting={sheetObject(sheet)}/></span>
        <span><small>{sheet.maker}</small>{paperStudies[id].role} ↓</span>
      </a>
    </li>;
  })}
</ol></article>)}</div></section><section aria-labelledby="paper-notebooks"><details><summary id="paper-notebooks">Inside the notebook · two short encounters</summary><p>A notebook can preserve different subjects together without providing a complete chronology. These encounters lead to the V&A’s digitized originals.</p>{notebooks.map(n=><article id={n.id} key={n.id}><h3>{n.title}</h3><p className="art-small">{n.object}</p><p>{n.documented}</p><h4>A question to carry into the original</h4><p>{n.looking}</p><p>{n.limit}</p><a href={n.source} target="_blank" rel="noreferrer">Open the institutional notebook viewer and account ↗</a></article>)}</details></section><ArtPaperFinder sheets={paperSummaries} artists={groups.map(([id,name])=>({id,name}))}/><nav className="art-paper-jump" aria-label="Artist groups">{groups.map(([id,name])=><a key={id} href={'#paper-'+id}>{name} ↓</a>)}</nav>{groups.map(([artist,name])=><section className="art-paper-group" id={'paper-'+artist} key={artist}><h2>{name}</h2><details className="art-paper-practice"><summary>{paperPractices.find(p=>p.id===artist)?.title} · the working practice</summary><p>{paperPractices.find(p=>p.id===artist)?.text}</p><a href={paperPractices.find(p=>p.id===artist)?.source} target="_blank" rel="noreferrer">View the museum record ↗</a></details>{acquisition.records.filter(r=>r.artist===artist).map(r=>{const s=paperStudies[r.id];const p=sheetObject(r);return <details className="art-paper-object" id={r.id} key={r.id}><summary><span className="sheet-preview"><ArtThumbnail painting={p}/></span><span className="sheet-title">{displayTitles[r.id]??r.title.split(/;| \(recto\)/)[0]}
 <small>{r.maker} · {r.date||'Undated'}</small></span>
 <small className="sheet-time">{sheetMinutes(s)} min read</small></summary><p className="art-small"><strong>Collection title</strong> · {r.title}</p><div className="art-paper-object-layout"><div><figure id={r.id+'-image'} tabIndex={-1}><p><a href={'#'+r.id+'-working-process'}>Read this sheet’s account ↓</a></p>{r.id==='kollwitz-paper-1'&&<p className="art-small">Historical subject: contemplation of suicide; non-graphic. The source photograph pairs two sides of one sheet: front (recto), the standing woman, at left; reverse (verso), the child studies, at right. They are not one continuous composition.</p>}<ArtPaperObjectViewer caption={<>{r.maker} · {r.medium}<br/>{r.dimensions}<br/>{r.credit} · {r.rights}<br/><a href={r.source} target="_blank" rel="noreferrer">Object record · {r.accession} ↗</a> · <a href={r.licenseUrl} target="_blank" rel="noreferrer">Image terms ↗</a></>} painting={p} points={s.prompts} reverse={s.reverse}/></figure><ArtObservationNotebook painting={p} reverse={s.reverse}/><p className="art-small">Open “Read the sheet” to highlight or inspect a detail.</p></div><ArtPaperStudy study={s}/></div><div className="art-paper-return-actions"><ArtPaperSelectionNav id={r.id} sheets={paperSummaries}/><ArtPaperCloseButton title={r.title}/><a href={'#paper-'+artist}>↑ Back to {name}</a></div></details>})}</section>)}<footer className="art-room-footer"><Link href="/study/art#collection">Return to paintings and the existing collection →</Link><Link href="/study/art/sources">Sources and reproduction policy →</Link></footer></ArtRoomFrame>}
