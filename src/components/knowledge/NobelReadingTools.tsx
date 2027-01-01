'use client';

import {useEffect,useState} from 'react';

type Collection='discoveries'|'nobel';
type SavedReading={slug:string;title:string;href:string;section:string;sectionTitle:string;percent:number;updatedAt:number};
type ReadingPreferences={size:0|1|2;focus:boolean};
type Props={year?:string;slug:string;title:string;href:string;sections:{id:string;title:string}[];collection?:Collection};
const savedKey=(collection:Collection)=>`dai-${collection}-reading-progress-v1`;
const preferenceKey=(collection:Collection)=>`dai-${collection}-reading-preferences-v1`;
const cookieKey=(collection:Collection)=>`dai_${collection}_reading_v1`;
const collectionPath=(collection:Collection)=>collection==='discoveries'?'/study/curiosity/discoveries':'/study/nobel';
const inMemorySaved:Partial<Record<Collection,SavedReading>>={};

function parseSaved(value:string|undefined,collection:Collection):SavedReading|undefined{if(!value)return;try{const record=JSON.parse(value) as Partial<SavedReading>;if(typeof record.slug!=='string'||typeof record.title!=='string'||typeof record.href!=='string'||!record.href.startsWith(collectionPath(collection)+'/'))return;return{slug:record.slug,title:record.title,href:record.href,section:typeof record.section==='string'?record.section:'one-minute',sectionTitle:typeof record.sectionTitle==='string'?record.sectionTitle:'In one minute',percent:typeof record.percent==='number'?Math.max(0,Math.min(100,record.percent)):0,updatedAt:typeof record.updatedAt==='number'?record.updatedAt:0}}catch{return undefined}}
function readSaved(collection:Collection):SavedReading|undefined{if(inMemorySaved[collection])return inMemorySaved[collection];try{const local=window.localStorage.getItem(savedKey(collection));if(local)return inMemorySaved[collection]=parseSaved(local,collection)}catch{/* Continue with the first-party cookie fallback. */}try{const key=cookieKey(collection),cookie=document.cookie.split('; ').find(part=>part.startsWith(`${key}=`))?.slice(key.length+1);return cookie?inMemorySaved[collection]=parseSaved(decodeURIComponent(cookie),collection):undefined}catch{return undefined}}
function writeSaved(value:SavedReading,collection:Collection):'local'|'cookie'|'session'{inMemorySaved[collection]=value;const serialized=JSON.stringify(value);try{window.localStorage.setItem(savedKey(collection),serialized);return'local'}catch{/* Storage may be disabled or full. */}try{const key=cookieKey(collection),secure=location.protocol==='https:'?'; Secure':'';document.cookie=`${key}=${encodeURIComponent(serialized)}; Path=${collectionPath(collection)}; Max-Age=15552000; SameSite=Lax${secure}`;return document.cookie.includes(`${key}=`)?'cookie':'session'}catch{return'session'}}

export function KnowledgeCollectionResume({collection='nobel'}:{collection?:Collection}){
 const [saved,setSaved]=useState<SavedReading>();
 useEffect(()=>{const frame=requestAnimationFrame(()=>setSaved(readSaved(collection)));return()=>cancelAnimationFrame(frame)},[collection]);
 if(!saved||saved.percent<2)return null;
 return <aside className="nobel-resume" aria-label="Continue reading"><p className="kn-kicker">PICK UP WHERE YOU LEFT OFF</p><p><strong>{saved.title}</strong><span>{saved.sectionTitle} · {saved.percent}% read</span></p><a href={`${saved.href}#${saved.section}`}>Continue this story →</a></aside>;
}

export function NobelCollectionResume(){return <KnowledgeCollectionResume collection="nobel"/>}

export function StoryContents({children,year}:{children:React.ReactNode;year?:string}) {
  return (
    <aside className="knowledge-contents">
      {year&&<time dateTime={year} aria-hidden="true">{year}</time>}
      <details name="story-controls"
        onKeyDown={e => {
          if (e.key !== "Escape") return;
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }}
        onBlur={e => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
        }}
        onClick={e => {
          const link = e.target instanceof Element && e.target.closest("a");
          if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          const target = document.getElementById(link.hash.slice(1));
          if (!target) return;
          e.currentTarget.open = false;
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }}
      >
        {children}
      </details>
      <a href="#knowledge-content">Top ↑</a>
    </aside>
  );
}

export default function NobelReadingTools({year,slug,title,href,sections,collection='nobel'}:Props){
 const [progress,setProgress]=useState(0);const [saved,setSaved]=useState<SavedReading>();const [storageStatus,setStorageStatus]=useState<'checking'|'saved'|'session'|'cleared'>('checking');const [preferences,setPreferences]=useState<ReadingPreferences>({size:0,focus:false});
 useEffect(()=>{
  const links = document.querySelectorAll<HTMLAnchorElement>(".knowledge-contents nav a");
  for (const link of links) {
   if (link.hash === "#" + saved?.section) link.setAttribute("aria-current", "location");
   else link.removeAttribute("aria-current");
  }
 },[saved?.section]);
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('.knowledge-room');
  const preferenceFrame=requestAnimationFrame(()=>{try{const parsed=JSON.parse(localStorage.getItem(preferenceKey(collection))||'{}') as Partial<ReadingPreferences>;const next:ReadingPreferences={size:parsed.size===1||parsed.size===2?parsed.size:0,focus:Boolean(parsed.focus)};setPreferences(next);root?.setAttribute('data-reading-size',String(next.size));root?.toggleAttribute('data-reading-focus',next.focus)}catch{/* Defaults stay available if local storage is unavailable. */}});
  const article=document.querySelector<HTMLElement>('.kn-reading');if(!article)return()=>cancelAnimationFrame(preferenceFrame);const previous=readSaved(collection);
  let pending=0;
  const update=()=>{if(pending)return;pending=requestAnimationFrame(()=>{pending=0;if(window.scrollY<80&&previous?.slug===slug&&previous.percent>=2){setSaved(previous);setProgress(previous.percent);setStorageStatus('saved');return}const rect=article.getBoundingClientRect();const available=Math.max(1,article.scrollHeight-innerHeight*.55);const percent=Math.min(100,Math.max(0,Math.round((innerHeight*.45-rect.top)/available*100)));const active=[...sections].reverse().find(section=>{const element=document.getElementById(section.id);return element&&element.getBoundingClientRect().top<=innerHeight*.35})||sections[0];const record:SavedReading={slug,title,href,section:active?.id||'one-minute',sectionTitle:active?.title||'In one minute',percent,updatedAt:Date.now()};setStorageStatus(writeSaved(record,collection)==='session'?'session':'saved');setSaved(record);setProgress(percent)})};
  const initialFrame=requestAnimationFrame(update);window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(preferenceFrame);cancelAnimationFrame(initialFrame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);if(pending)cancelAnimationFrame(pending)};
 },[slug,title,href,sections,collection]);
 const setSize=(size:0|1|2)=>{const next={...preferences,size};setPreferences(next);document.querySelector('.knowledge-room')?.setAttribute('data-reading-size',String(size));try{localStorage.setItem(preferenceKey(collection),JSON.stringify(next))}catch{}}
 const toggleFocus=()=>{const next={...preferences,focus:!preferences.focus};setPreferences(next);document.querySelector('.knowledge-room')?.toggleAttribute('data-reading-focus',next.focus);try{localStorage.setItem(preferenceKey(collection),JSON.stringify(next))}catch{}}
 const clearSavedPosition=()=>{delete inMemorySaved[collection];try{window.localStorage.removeItem(savedKey(collection))}catch{}try{document.cookie=`${cookieKey(collection)}=; Path=${collectionPath(collection)}; Max-Age=0; SameSite=Lax`}catch{}setSaved(undefined);setProgress(0);setStorageStatus('cleared')}
 const resume=saved?.slug===slug&&saved.percent>=2?saved:undefined;
 return <div className="nobel-reading-tools" aria-label="Reading controls">
  <div className="nobel-reading-progress"><span>Reading progress</span><progress max="100" value={progress} aria-label={`${progress}% of this story read`}/><span>{progress}%</span></div>
  <StoryContents year={year}>
    <summary>On this page<span> · {sections.length} sections</span></summary>
    <nav aria-label="Story contents">{sections.map(section=><a key={section.id} href={'#'+section.id}>{section.title}</a>)}</nav>
  </StoryContents>
  <details name="story-controls" className="story-reader-options" onKeyDown={e=>{
    if(e.key==='Escape'){
      e.currentTarget.open=false;
      e.currentTarget.querySelector('summary')?.focus();
    }
  }} onBlur={e=>{
    if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false;
  }}><summary><span>Reading </span>options &amp; print</summary><div className="story-popover"><div className="nobel-reading-actions"><div className="nobel-text-size" role="group" aria-label="Text size"><span>Text size</span><button type="button" aria-label="Decrease text size" onClick={()=>setSize(Math.max(0,preferences.size-1) as 0|1|2)} disabled={preferences.size===0}>A−</button><button type="button" aria-label="Increase text size" onClick={()=>setSize(Math.min(2,preferences.size+1) as 0|1|2)} disabled={preferences.size===2}>A+</button></div><button type="button" aria-pressed={preferences.focus} onClick={toggleFocus}>{preferences.focus?'Exit focused reading':'Focus reading'}</button><button type="button" onClick={()=>window.print()}>Print this story</button>{resume&&<><a href={`${href}#${resume.section}`}>Resume at “{resume.sectionTitle}” →</a><button type="button" onClick={clearSavedPosition}>Clear saved position</button></>}</div>
  <span className="nobel-reading-saved" aria-live="polite">{storageStatus==='checking'?'Checking browser storage…':storageStatus==='cleared'?'Saved reading position cleared.':storageStatus==='saved'?'Reading progress is saved in this browser only.':'Reading progress is available while this tab stays open; browser storage is unavailable.'}</span></div></details>
 </div>
}
