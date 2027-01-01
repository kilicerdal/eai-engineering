'use client';
import Link from 'next/link';
import {useArtFinderUrl} from './useArtFinderUrl';
import {artSearchMatches,artSearchText} from '@/lib/art/search';
import './ArtVisitChooser.css';

export type ArtVisitChoice={
  id:string; title:string; intro:string; href:string; kind:'short'|'question'|'exhibition';
  duration:string; colors:{color:string;interpreted:boolean}[];
};

const formats=[
  {id:'short',title:'A first visit',label:'Short introductions'},
  {id:'question',title:'Look through a question',label:'Question-led visits'},
  {id:'exhibition',title:'A small exhibition',label:'Exhibitions'},
] as const;

function VisitCard({visit}:{visit:ArtVisitChoice}){
  return <article className="visit-index-visit">
    <div className="visit-index-meta">
      <span>{visit.duration}</span>
      <span className="visit-index-palette" aria-hidden="true">
        {visit.colors.map(({color,interpreted},i)=>
          <span key={i} className={interpreted?'visit-index-interpreted':undefined} style={{backgroundColor:color}}/>
        )}
      </span>
      <span>{visit.colors.length} works</span>
    </div>
    <h3><Link href={visit.href}>{visit.title} →</Link></h3>
    <p>{visit.intro}</p>
  </article>;
}

export default function ArtVisitChooser({visits}:{visits:ArtVisitChoice[]}){
  const {query,group:kind,change}=useArtFinderUrl('visit',['short','question','exhibition']);
  const matches=visits.filter(v=>(kind==='all'||v.kind===kind)&&artSearchMatches(query,artSearchText(v.id,v.title,v.intro)));
  const hasInterpretations=matches.some(v=>v.colors.some(c=>c.interpreted));
  return <>
    <div className="art-visit-chooser visit-index-finder">
      <div className="visit-index-controls">
        <div className="art-search-row">
          <label>Find a guided visit
            <input type="search" value={query} maxLength={100} placeholder="A subject, title or question" onChange={e=>change({query:e.target.value})}/>
          </label>
          {query&&<button onClick={()=>change({query:''})}>Clear visit search</button>}
        </div>
        <div className="art-visit-formats" role="group" aria-label="Visit format">
          <button aria-pressed={kind==='all'} onClick={()=>change({group:'all'})}>All visits{kind!=='all'&&' · '+visits.length}</button>
          {formats.map(f=><button key={f.id} aria-pressed={kind===f.id} onClick={()=>change({group:f.id})}>
            {f.label}{kind!==f.id&&' · '+visits.filter(v=>v.kind===f.id).length}
          </button>)}
        </div>
      </div>
      <p className="visit-index-total" role="status" aria-atomic="true">
        <strong>{matches.length}</strong>{' '}{matches.length===1?'visit':'visits'} available
      </p>
    </div>
    {!matches.length?<div className="art-empty">
      <h2>Try another question.</h2>
      <p>No visits match this search and format. Your saved visits are unchanged.</p>
      <button onClick={()=>change({query:'',group:'all'})}>Show all guided visits</button>
    </div>:<p className="visit-index-key">One color per work, in visit order. Solid swatches sample the reproductions.{hasInterpretations&&' Striped swatches interpret written descriptions.'}</p>}
    {formats.map(f=>{
      const group=matches.filter(v=>v.kind===f.id);
      if(!group.length) return null;
      const brief=group.filter(v=>v.kind==='short'&&v.colors.length===3);
      const regular=group.filter(v=>!brief.includes(v));
      const question=f.id==='question';
      return <section key={f.id} id={'visits-'+f.id} aria-labelledby={'visits-'+f.id+'-title'} className="visit-index-group">
        <h2 id={'visits-'+f.id+'-title'} className={question?'visit-index-question':undefined}>
          {question&&<span aria-hidden="true">“</span>}{f.title}
        </h2>
        {regular.length>0&&<div className={`art-hub-cards ${question?'visit-index-paired':''}`}>
          {regular.map(v=><VisitCard key={v.id} visit={v}/>)}
        </div>}
        {brief.length>0&&<section className="visit-index-brief" aria-labelledby="short-visits-heading">
          <h3 id="short-visits-heading">Five-minute introductions</h3>
          <div className="visit-index-paired">{brief.map(v=><VisitCard key={v.id} visit={v}/>)}</div>
        </section>}
      </section>;
    })}
  </>;
}
