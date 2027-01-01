'use client';

import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {topics, type CatalogueItem} from '@/lib/studio-topics';
import StudyMark from './StudyMark';
import {useComfort} from './useComfort';

function find(topic='') {
  window.dispatchEvent(new CustomEvent('studio-search',{detail:topic}));
}

export function StudyTools({onViewChange}:{onViewChange?:()=>void}){
  const {data,ready,update,error}=useComfort();
  return <div className="study-tools">
    <button type="button" aria-haspopup="dialog" onClick={()=>find()}>Find a topic</button>
    <button type="button" aria-pressed={!!data.focus} disabled={!ready} onClick={()=>{if(update(d=>({...d,focus:!d.focus}))) onViewChange?.();}}>
      {data.focus?'Leave focus view':'Focus view'}
    </button>
    {error&&<small role="status">{error}</small>}
  </div>;
}

function IdeaStudy({name}: {name:string}){
  return <svg width="32" height="28" viewBox="0 0 36 30" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    {name==="Light" ? <><path d="M7 25 18 4l11 21zM0 17h11l12-4 13-4"/><path stroke="#97dbcb" d="m23 13 13 4"/><path stroke="#ec9666" d="m23 13 12 10"/></> :
      name==="Time" ? <><path d="M7 3h22M18 3l8 19M5 19q11 14 26 0"/><path strokeDasharray="2 2" d="m18 3-9 19"/><circle cx="26" cy="22" r="3" fill="currentColor"/></> :
      <><path d="M1 26V4h34v22zM1 26l21-13L1 4m34 22L22 13l13-9M13 9h15v10H13z"/><circle cx="22" cy="13" r="1.5" fill="currentColor"/></>}
  </svg>;
}

export function TopicEntrance(){
  return <div className="topic-entry">
    <button type="button" aria-haspopup="dialog" onClick={e=>{e.currentTarget.focus();find();}}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>
      Search across rooms
    </button>
    <span>Follow an idea</span>
    {topics.slice(0,3).map(t=><button key={t.name} onClick={e=>{e.currentTarget.focus();find(t.name);}}><IdeaStudy name={t.name}/>{t.name} ↗</button>)}
  </div>;
}

const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
type Entry=CatalogueItem & {match:string};
function groups(data:Entry[], text:string) {
  const needle=normalize(text);
  const buckets=new Map<string,Entry[]>();
  if(!needle) return buckets;
  const words=needle.split(' ');
  const path=topics.find(t=>normalize(t.name)===needle)?.items??[];
  const weight=(e:Entry)=>path.includes(e.href)?path.indexOf(e.href):normalize(e.title+' '+e.by).includes(needle)?20:30;
  const results=data.filter(e=>words.every(word=>e.match.includes(word))).sort((a,b)=>weight(a)-weight(b));
  for(const e of results){
    if(!buckets.has(e.room)) buckets.set(e.room,[]);
    buckets.get(e.room)!.push(e);
  }
  return buckets;
}

// Highlight matches without injecting HTML or changing the displayed spelling.
function ResultTitle({title,query}:{title:string;query:string}) {
  const words=normalize(query).split(' ').filter(Boolean);
  if(!words.length)return title;
  return title.split(/([\p{L}\p{M}\p{N}]+)/u).map((part,i)=>{
    const value=normalize(part);
    const match=words.find(w=>value.includes(w));
    if(!match)return part;
    const at=value.indexOf(match);
    return <span key={i}>{part.slice(0,at)}<mark>{part.slice(at,at+match.length)}</mark>{part.slice(at+match.length)}</span>;
  });
}

export default function StudioSearch(){
  const path=usePathname();
  const modal=useRef<HTMLDialogElement>(null);
  const [text,setText]=useState('');
  const [data,setData]=useState<Entry[]>();
  const [open,setOpen]=useState(false);
  const [failed,setFailed]=useState(false);
  const [expanded,setExpanded]=useState<Record<string,number>>({});
  const topic=topics.find(t=>t.items.includes(path));
  function change(value:string) {setText(value);setExpanded({});}
  useEffect(()=>{
    const show=(e:Event)=>{
      change((e as CustomEvent<string>).detail);
      setOpen(true);
      modal.current?.showModal();
      modal.current?.querySelector('input')?.focus();
    };
    window.addEventListener('studio-search',show);
    return ()=>window.removeEventListener('studio-search',show);
  },[]);
  useEffect(()=>{
    if(!open||data||failed) return;
    const request=new AbortController();
    fetch('/study/catalogue',{signal:request.signal})
      .then(response=>{if(!response.ok) throw Error();return response.json();})
      .then((rows:CatalogueItem[])=>setData(rows.map(row=>({...row,match:normalize([row.room,row.title,row.by,row.terms].join(' '))}))))
      .catch(()=>{if(!request.signal.aborted) setFailed(true);});
    return ()=>request.abort();
  },[open,data,failed]);
  const matches=groups(data??[],text);
  const count=Array.from(matches.values()).reduce((n,rows)=>n+rows.length,0);
  const theme=topics.find(t=>normalize(t.name)===normalize(text));
  return <>
    {topic&&<aside className="topic-entry" aria-label="Related studies">
      <span>{topic.question}</span><button onClick={()=>find(topic.name)}>Explore {topic.name.toLowerCase()} across rooms →</button>
    </aside>}
    <dialog ref={modal} id="studio-find" aria-labelledby="find-title"
      onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.currentTarget.close();}}}
      onClose={()=>{
        setOpen(false);change('');setFailed(false);
        if(document.activeElement===document.body) {
          const menu=document.getElementById('study-menu-toggle');
          (menu?.offsetWidth?menu:document.getElementById('study-more-toggle'))?.focus({preventScroll:true});
        }
      }}
      onClick={e=>{if(e.target===e.currentTarget) modal.current?.close();}}>
      <div>
        <div className="find-top"><h2 id="find-title">Across the Studio</h2>
          <button type="button" onClick={()=>modal.current?.close()}>Close ×</button></div>
        <input type="search" value={text} maxLength={100} aria-label="Find a topic across rooms" placeholder="Artist, book, discovery or idea" onChange={e=>change(e.target.value)}/>
        {failed?<p role="alert">The catalogue couldn’t load. <button onClick={()=>setFailed(false)}>Try again</button></p>
          :!data?<p role="status">Opening the catalogue…</p>
          :<><p role="status">{text.trim()?(count?count+' '+(count===1?'result':'results')+' across '+matches.size+' '+(matches.size===1?'collection':'collections'):'No matches. Try a shorter title or a topic below.'):'Search public collections. Your notes and drafts stay private.'}</p>
          {!count&&<div className="find-themes">
            {text.trim()&&<StudyMark/>}
            <div>{topics.map(t=><button key={t.name} onClick={()=>{change(t.name);modal.current?.querySelector("input")?.focus();}}>{t.name}</button>)}</div>
          </div>}
          {theme&&<nav className="subject-path" aria-label={theme.name+' through different disciplines'}><p>{theme.question}<span>Selected examples</span></p>
            {theme.items.slice(0,4).map(href=>{
              const item=data.find(r=>r.href===href);
              const position=item&&Array.from(matches.keys()).indexOf(item.room);
              return item&&position!==undefined&&position>=0&&<a key={href} href={'#result-group-'+position} onClick={e=>{
                e.preventDefault();
                const first=modal.current?.querySelector<HTMLAnchorElement>('#result-group-'+position+' a');
                first?.focus({preventScroll:true});
                first?.scrollIntoView({block:'center'});
              }} aria-label={'Jump to '+item.room}><StudyMark href={href} image={item.image}/>{item.room}</a>
            })}
          </nav>}
          {Array.from(matches,([room,rows],position)=><section key={room} id={'result-group-'+position}>
            <h3>{room} <span>{rows.length}</span></h3>
            {rows.slice(0,expanded[room]||3).map(r=><a key={r.href} href={r.href} onClick={()=>modal.current?.close()}>
              <StudyMark href={r.href} image={r.image}/><span><ResultTitle title={r.title} query={text}/></span><small>{r.by}{r.href===path?' · This page':''}</small>
            </a>)}
            {rows.length>3&&<button aria-expanded={!!expanded[room]} onClick={event=>{
              const section=event.currentTarget.closest('section');
              const shown=expanded[room]||3;
              const more=shown<rows.length;
              setExpanded(prev=>({...prev,[room]:more?shown+15:0}));
              if(more) requestAnimationFrame(()=>section?.querySelectorAll('a')[shown]?.focus());
            }}>
              {expanded[room]>=rows.length?'Show fewer':'Show more in '+room}
            </button>}
          </section>)}</>}
      </div>
    </dialog>
  </>;
}
