'use client';
import {browserSavingScope} from '@/lib/signature-experience';
import NavigationDraftGuard from './NavigationDraftGuard';
import LearningComfort from './LearningComfort';
import ReadingUndo from './ReadingUndo';
import WritingStatus from './WritingStatus';
import {useEffect,useState} from 'react';
import {usePathname,useSelectedLayoutSegment} from 'next/navigation';
import Link from 'next/link';
import {rooms,feedbackDraft,publicPageLink} from '@/lib/your-space';
export default function SiteCompanion({embedded=false,project=false}:{embedded?:boolean;project?:boolean}){const path=usePathname(),segment=useSelectedLayoutSegment(),[panel,setPanel]=useState<'feedback'|'rooms'|'settings'|null>(null),[kind,setKind]=useState('Something is unclear'),[detail,setDetail]=useState(''),[notice,setNotice]=useState('');useEffect(()=>{queueMicrotask(()=>{setPanel(null);setNotice('');});},[path]);
 useEffect(()=>{
  if (embedded && panel) document.getElementById('site-'+panel)?.scrollIntoView({block:'nearest',behavior:'instant'});
 },[embedded,panel]);
 const projectPage=/^\/engineering\/(release-intelligence|order-once|claim-twice|settlementlab|lab|agent-reliability-lab|private-lab)$/.test(path);
 // A missing URL has its own recovery navigation and no valid public link to share.
 if(segment==='/_not-found'||segment==='_not-found')return null;
 if(project!==projectPage || path.startsWith('/recruiters') || (path==='/')!==embedded)return null;const Container=embedded||project?'div':'footer';async function copy(value:string){try{await navigator.clipboard.writeText(value);setNotice('Copied. You choose where to share it.');}catch{setNotice('Copy was unavailable. Select the text below to copy it manually.');}}const draft=feedbackDraft(path,kind,detail);const compact=path==='/'||path.startsWith('/engineering');const settings=<><LearningComfort/><ReadingUndo/><WritingStatus><div className="companion-saving"><p><Link href="/updates">What’s new →</Link> · <Link href="/guide/site-refinement">Try the local refinement review →</Link></p><p>{browserSavingScope} Check the saving status beside your work.</p><details><summary>Optional account saving</summary><p>Account saving is separate and only covers the data listed in your account settings.</p></details><div className="companion-actions"><Link href="/your-space#saving">Find backup and recovery options →</Link><Link href="/study/privacy">Privacy & saved learning</Link><button onClick={()=>copy(publicPageLink(path))}>Copy public page link</button></div><p>Public link only: <a href={publicPageLink(path)}>{publicPageLink(path)}</a>. This link excludes drafts, answers, preferences and private notes.</p></div></WritingStatus></>;
 const destinations=<nav aria-label="All rooms"><Link href="/start">Start here →</Link><Link href="/artworks">Artwork →</Link>{rooms.map(([name,href])=><Link key={href} href={href} aria-current={path===href?'page':undefined}>{name} →</Link>)}</nav>;
 function closePanel(){
  setPanel(null);
  if (panel) document.getElementById(panel+'-toggle')?.focus();
 }
 function trigger(name:NonNullable<typeof panel>,label:string){
  return <button type="button" id={name+'-toggle'} aria-controls={panel===name?'site-'+name:undefined}
   aria-expanded={panel===name} onClick={event=>{
    if (embedded) event.currentTarget.focus({preventScroll:true});
    setPanel(panel===name?null:name);
    setNotice('');
   }}>{label}</button>;
 }
 return <Container className={path.startsWith("/study")?"site-companion room-tail":"site-companion"} role={embedded||project?"group":undefined} aria-label="Explore, save and get help"
   onKeyDown={e=>{if(panel&&e.key==='Escape')closePanel();}}>
  <div className="companion-main">
   {embedded?<span>Support</span>:path!=="/study"&&<Link href="/">eAI home</Link>}
   <Link href="/your-space">Saved work</Link><Link href="/guide">Help</Link>
   {embedded?trigger('rooms','Explore the rooms'):<details><summary>Explore the rooms</summary>{destinations}</details>}
   {trigger('feedback','Share feedback')}
   {embedded&&trigger('settings','Settings, saving & recovery')}
  </div>
  {embedded&&panel==='rooms'&&<div id="site-rooms">{destinations}</div>}
  {panel==='feedback'&&<section id="site-feedback" className="companion-feedback"><h2>Help make this clearer.</h2><p>Prepare a message for support. No saved work is attached, and nothing is sent automatically.</p><label>What happened?<select value={kind} onChange={e=>setKind(e.target.value)}><option>Something is unclear</option><option>Something is not working</option><option>A source or answer may be wrong</option><option>An accessibility problem</option><option>An idea for improvement</option></select></label><label>Details · optional<textarea value={detail} maxLength={2000} onChange={e=>setDetail(e.target.value)} placeholder="What were you trying to do? Please leave out personal or confidential information."/></label><div className="companion-actions"><button onClick={()=>copy(draft)}>Copy feedback draft</button><a href={'mailto:support@eai.engineering?subject='+encodeURIComponent('eAI feedback')+'&body='+encodeURIComponent(draft)}>Open email draft ↗</a><button onClick={closePanel}>Close feedback</button></div><details><summary>Review exactly what is included</summary><pre>{draft}</pre></details></section>}
  <NavigationDraftGuard/>
  {embedded?<div id="site-settings" hidden={panel!=='settings'}>{settings}</div>
   :compact?<details className="ek-settings"><summary>Settings, saving &amp; recovery</summary>{settings}</details>:settings}
  {notice&&<p role="status">{notice}</p>}
 </Container>;
}
