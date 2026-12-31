'use client';

import Link from 'next/link';
import {useEffect,useState,type MouseEvent} from 'react';

const sections=[['project-work','Release Intelligence'],['engineering','Selected work'],['learning','Learning'],['artwork','Solve & explore'],['contact','Contact']];

export default function HomeJumpNav(){
 const [active,setActive]=useState('');
 useEffect(()=>{
  const sync=()=>setActive(location.hash.slice(1));sync();window.addEventListener('hashchange',sync);
  const targets=sections.map(([id])=>document.getElementById(id)).filter((target):target is HTMLElement=>Boolean(target));
  if(!('IntersectionObserver' in window))return()=>window.removeEventListener('hashchange',sync);
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
   if(visible[0])setActive(visible[0].target.id);
  },{rootMargin:'-18% 0px -68% 0px',threshold:0});
  targets.forEach(target=>observer.observe(target));
  return()=>{window.removeEventListener('hashchange',sync);observer.disconnect();};
 },[]);
 function focusTarget(event:MouseEvent<HTMLElement>){
  const href=(event.target as Element).closest('a')?.hash;
  if(!href || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  const target=document.getElementById(href==='#artwork'?'problem-entry':href.slice(1));
  if(!target)return;
  setActive(href.slice(1));
  target.closest('details.quiet-chapter')?.setAttribute('open','');
  requestAnimationFrame(()=>{
   target.tabIndex=-1;
   target.focus({preventScroll:true});
  });
 }
 return <nav className="home-jump-nav" aria-label="Homepage sections" onClick={focusTarget}><span>Jump to</span>{sections.map(([id,label])=><Link key={id} href={`#${id}`} aria-current={active===id?'location':undefined}>{label}</Link>)}<Link href="/engineering/projects">Projects</Link></nav>;
}
