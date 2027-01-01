'use client';

import BrandWordmark from '@/components/BrandWordmark';
import Image from 'next/image';
import Link, {useLinkStatus} from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useRef, useState, type MouseEvent} from 'react';

export function LinkProgress({label="Engineering"}:{label?:string}) {
  const {pending} = useLinkStatus();
  return pending ? <span role="status" className="ek-pending">Opening {label}…</span> : null;
}

// Source images are requested at thumbnail size only while the index is open.
const chapters = [
  ["project-work","Release","optics","Release Intelligence","Would you ship a rounding error?"],
  ["engineering","Cases","playwright","Selected work","Four investigations"],
  ["checkout-replay","Replay","/images/heritage/measure-of-time","Checkout replay","One order or two?"],
  ["artwork","Solve","/images/heritage/ephesus-ai","Solve & explore","Bring an engineering problem"],
  ["learning","Learn","stacks","Learning","Explore the dAI library"],
  ["about","About","/images/heritage/orbital-score","About","Principles, evidence and design"],
  ["contact","Contact","desk","Contact","Start a conversation"]
] as const;

function thumbnail(image:string) {
  return <Image src={(image.startsWith("/") ? image : "/collection/"+image)+".webp"}
    width={66} height={46} sizes="66px" alt="" />;
}

export default function HomeHeader(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [chapter,setChapter]=useState(-1);
  const router=useRouter();
  const header=useRef<HTMLElement>(null);
  const menu=useRef<HTMLButtonElement>(null);

  // Next keeps this page mounted while a project is open. With a fragment in
  // the URL, its default Back behavior reselects the chapter instead of the
  // exact project. Remember that link's on-screen position for this visit only.
  const place=useRef<{url:string;link:HTMLAnchorElement;y:number;width:number} | null>(null);
  useEffect(()=>{
    const home=header.current?.closest('main');
    if(!home)return;
    const saved=place.current;
    const frame=requestAnimationFrame(()=>{
      if(!saved || saved.url!==location.href || !saved.link.getClientRects().length)return;
      saved.link.focus({preventScroll:true});
      if(innerWidth===saved.width)window.scrollTo({top:saved.y,behavior:'instant'});
      else saved.link.scrollIntoView({block:'center',behavior:'instant'});
      place.current=null;
    });
    function remember(event:globalThis.MouseEvent){
      if(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
      const link=event.target instanceof Element ? event.target.closest('a') : null;
      if(!(link instanceof HTMLAnchorElement) || !location.hash || link.target || link.origin!==location.origin || link.pathname==='/')return;
      place.current={url:location.href,link,y:scrollY,width:innerWidth};
    }
    home.addEventListener('click',remember,true);
    return()=>{cancelAnimationFrame(frame);home.removeEventListener('click',remember,true);};
  },[]);

  useEffect(()=>{
    const hero=document.querySelector<HTMLElement>('.atlas-hero');
    if(!hero)return;
    const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width:761px) and (not (update: slow))');
    const action=hero.querySelector<HTMLElement>(".home-primary-actions .primary");
    let frame=0;
    function light(event:PointerEvent){
      if(frame||!motion.matches||document.documentElement.dataset.decorativeMotion==='reduced'||event.pointerType!=='mouse')return;
      const el=event.currentTarget as HTMLElement;
      frame=requestAnimationFrame(()=>{
        frame=0;
        const rect=el.getBoundingClientRect();
        if(action?.matches(":hover")){
          const box=action.getBoundingClientRect();
          action.style.setProperty('--pull', ((event.clientX-box.left)/box.width-.5)*9+'px');
        }
        el.style.setProperty('--light-x', (event.clientX-rect.left)+'px');
        el.style.setProperty('--light-y', (event.clientY-rect.top)+'px');
        // The three bevels face slightly different directions.
        const dx=(event.clientX-rect.left)/rect.width-.5;
        const dy=(event.clientY-rect.top)/rect.height-.5;
        el.style.setProperty('--glint', String(dx - .18*dy));
        el.style.setProperty('--lift', String(dy));
      });
    }
    function resetLight(){
      cancelAnimationFrame(frame);
      frame=0;
      for(const key of ['--light-x','--light-y','--glint','--lift'])hero?.style.removeProperty(key);
      action?.style.removeProperty('--pull');
    }
    const comfort=new MutationObserver(resetLight);
    comfort.observe(document.documentElement,{attributes:true,attributeFilter:['data-decorative-motion']});
    motion.addEventListener('change',resetLight);
    hero.addEventListener('pointerleave',resetLight);
    hero.addEventListener('pointermove',light);
    return()=>{
      comfort.disconnect();
      motion.removeEventListener('change',resetLight);
      hero.removeEventListener('pointermove',light);
      hero.removeEventListener('pointerleave',resetLight);
      resetLight();
    };
  },[]);

  useEffect(()=>{
    const sync=()=>{
      const section=location.hash.slice(1);
      if(section==='ai-assistant')router.replace('/chat');
      else if(['projects','platform','case-studies','tools','qa-dashboard','ai-test-generator','job-matcher'].includes(section)||/^project-\d+$/.test(section))router.replace('/engineering#'+section);
    };
    sync();window.addEventListener('hashchange',sync);
    return()=>window.removeEventListener('hashchange',sync);
  },[router]);

  useEffect(()=>{
    const bar=header.current;
    if(!bar)return;
    const anchors=chapters.map(([id])=>{
      const target=document.getElementById(id);
      return target?.closest('details.quiet-chapter,#atelier') ?? target;
    });
    let frame=0;
    const update=()=>{
      frame=0;
      let current=-1;
      anchors.forEach((anchor,i)=>{
        if(anchor && anchor.getBoundingClientRect().top <= Math.max(95,innerHeight*.32))current=i;
      });
      const depth=scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight);
      if(bar.hasAttribute("data-floating") !== (scrollY>80))bar.toggleAttribute("data-floating",scrollY>80);
      bar.style.setProperty("--progress",String(Math.min(1,Math.max(0,depth))));
      setChapter(current);
    };
    const refresh=()=>{if(!frame)frame=requestAnimationFrame(update);};
    refresh();
    const resize=new ResizeObserver(refresh);
    resize.observe(document.body);
    window.addEventListener("scroll",refresh,{passive:true});
    return()=>{window.removeEventListener("scroll",refresh);cancelAnimationFrame(frame);resize.disconnect();};
  },[]);

  useEffect(()=>{
    if(!menuOpen)return;
    const closeOutside=(event:PointerEvent)=>{if(!header.current?.contains(event.target as Node))setMenuOpen(false);};
    const wide=matchMedia('(min-width:761px)');
    const close=()=>setMenuOpen(false);
    wide.addEventListener('change',close);
    document.addEventListener('pointerdown',closeOutside);
    return()=>{
      wide.removeEventListener('change',close);
      document.removeEventListener('pointerdown',closeOutside);
    };
  },[menuOpen]);

  function focusHomeSection(event:MouseEvent<HTMLElement>){
    const link=(event.target as HTMLElement).closest('a');
    if(!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    setMenuOpen(false);
    if(!link.hash || link.pathname!=="/")return;
    const target=document.getElementById(link.hash==='#artwork'?'problem-entry':link.hash.slice(1));
    target?.closest('details.quiet-chapter')?.setAttribute('open','');
    if(target)requestAnimationFrame(()=>{
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
    });
  }

  return <header className="atlas-header" ref={header} onBlur={e=>{
    if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))setMenuOpen(false);
  }} onKeyDown={e=>{
    if(e.key==='Escape' && menuOpen){setMenuOpen(false);menu.current?.focus();}
  }}>
    <Link className="atlas-brand" href="#top" onClick={()=>setMenuOpen(false)}><BrandWordmark/></Link>
    <button ref={menu} className="atlas-menu" aria-describedby="current-home-stop" aria-expanded={menuOpen} aria-controls="atlas-nav" onKeyDown={e=>{
      if(e.key==='ArrowDown'){
        e.preventDefault();setMenuOpen(true);
        requestAnimationFrame(()=>header.current?.querySelector<HTMLAnchorElement>('#atlas-nav a')?.focus());
      }
    }} onClick={event=>{
      // Keep Escape and the arrow keys in the header after touch activation.
      event.currentTarget.focus({preventScroll:true});
      setMenuOpen(!menuOpen);
    }}>
      <span id="current-home-stop" hidden>Current section · {chapter<0 ? 'Foundry' : chapters[chapter][1]}</span>
      <span className="menu-label">Menu</span>
      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 14 14"><path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>
    </button>
    <nav id="atlas-nav" className={menuOpen?'is-open':''} aria-label="Main navigation" onClick={focusHomeSection} onKeyDown={event=>{
      if(!menuOpen || !['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
      event.preventDefault();
      const links=Array.from(event.currentTarget.querySelectorAll('a'));
      const current=links.indexOf(document.activeElement as HTMLAnchorElement);
      const next=event.key==='Home'?0:event.key==='End'?links.length-1:current+(event.key==='ArrowDown'?1:-1);
      links[(next+links.length)%links.length].focus();
    }}>
      <Link href="/engineering">{menuOpen&&thumbnail('studio')}<span>Engineering{menuOpen&&<small>Tools, labs and walkthroughs</small>}</span><LinkProgress/></Link>
      {!menuOpen&&<Link href="/engineering/projects">Projects</Link>}
      {chapters.map(([id,,image,title,preview],index)=>
        (menuOpen || index===0 || index>=5) &&
        <Link href={'#'+id} key={id} aria-current={index===chapter?'location':undefined}>
          {menuOpen&&thumbnail(image)}<span>{title}{menuOpen&&<small>{preview}</small>}</span>
        </Link>
      )}
      {menuOpen&&<>
        <Link href="/engineering/projects">Projects</Link>
        <Link href="/start/two-minutes">Two-minute introduction</Link>
      </>}
    </nav>
    <a className="atlas-dai-entry" href="/study" aria-label="Explore dAI Learning Studio">dAI <span className="studio-label">Learning Studio</span><span aria-hidden="true">→</span></a>
  </header>;
}
