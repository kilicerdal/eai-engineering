'use client';

import BrandWordmark from '@/components/BrandWordmark';
import Link, {useLinkStatus} from 'next/link';

export function LinkProgress(){
 const {pending}=useLinkStatus();
 return pending ? <span role="status" className="ek-pending">Loading…</span> : null;
}
import {useRouter} from 'next/navigation';
import {useEffect,useState,type MouseEvent} from 'react';

export default function HomeHeader(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [navSection,setNavSection]=useState('');
 const router=useRouter();

 useEffect(()=>{
  const sync=()=>{
   const section=location.hash.slice(1);
   if(section==='ai-assistant')router.replace('/chat');
   else if(['projects','platform','case-studies','tools','qa-dashboard','ai-test-generator','job-matcher'].includes(section)||/^project-\d+$/.test(section))router.replace(`/engineering#${section}`);
   else setNavSection(section);
  };
  sync();window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync);
 },[router]);

 useEffect(()=>{
  const targets=['project-work','about','contact'].map(id=>document.getElementById(id)).filter((target):target is HTMLElement=>Boolean(target));
  if(!targets.length||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
   if(visible[0])setNavSection(visible[0].target.id);
  },{rootMargin:'-18% 0px -68% 0px',threshold:0});
  targets.forEach(target=>observer.observe(target));
  return()=>observer.disconnect();
 },[]);

 useEffect(()=>{
  if(!menuOpen)return;
  const closeOutside=(event:PointerEvent)=>{if(!(event.target as Element).closest('.atlas-header'))setMenuOpen(false);};
  document.addEventListener('pointerdown',closeOutside);return()=>document.removeEventListener('pointerdown',closeOutside);
 },[menuOpen]);

 function focusHomeSection(event:MouseEvent<HTMLElement>){
  const link=(event.target as HTMLElement).closest('a');if(!link)return;
  setMenuOpen(false);const href=link.getAttribute('href');
  if(href?.startsWith('#'))requestAnimationFrame(()=>{const target=document.getElementById(href==='#artwork'?'problem-entry':href.slice(1));if(target)target.closest('details.quiet-chapter')?.setAttribute('open','');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}});
 }

 return <header className="atlas-header">
  <a className="atlas-brand" href="#top"><BrandWordmark/></a>
  <span className="atlas-chapter">THE THRESHOLD</span>
  <button className="atlas-menu" aria-expanded={menuOpen} aria-controls="atlas-nav" onKeyDown={e=>{if(e.key==='Escape')setMenuOpen(false);else if(e.key==='ArrowDown'){e.preventDefault();setMenuOpen(true);requestAnimationFrame(()=>document.querySelector<HTMLAnchorElement>('#atlas-nav a')?.focus());}}} onClick={()=>setMenuOpen(!menuOpen)}>Menu {menuOpen?'−':'+'}</button>
  <nav id="atlas-nav" className={menuOpen?'is-open':''} aria-label="Main navigation" onKeyDown={e=>{if(e.key==='Escape'){setMenuOpen(false);document.querySelector<HTMLButtonElement>('.atlas-menu')?.focus();}}} onClick={focusHomeSection}>
   <Link href="/engineering">Engineering<LinkProgress/></Link><a href="#project-work" aria-current={navSection==='project-work'?'location':undefined}>Projects</a><a href="#about" aria-current={navSection==='about'?'location':undefined}>About</a><a href="#contact" aria-current={navSection==='contact'?'location':undefined}>Contact</a>
  </nav>
  <a className="atlas-dai-entry" href="/study" aria-label="Explore dAI Learning Studio">dAI <span aria-hidden="true">↗</span></a>
 </header>;
}
