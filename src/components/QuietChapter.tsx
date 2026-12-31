'use client';
import Link from 'next/link';
import {useEffect,useRef,type ReactNode} from 'react';

const guides={
  solve:[["artwork","Start here"],["other-paths","Other paths"],["models","Models"],["lab-entrance","Investigation Lab"]],
  ideas:[["notes","Field notes"],["about","Principles"],["evidence-method","Evidence"],["explore-ai-atlas","AI Systems Atlas"]]
};

/** Deep links work on first load and on subsequent hash navigation. */
export default function QuietChapter({title,description,children,chapter}:{
  title:string;description:string;children:ReactNode;chapter?:keyof typeof guides
}){
  const ref=useRef<HTMLDetailsElement>(null);
  // An Activity reactivated by Back keeps its disclosure and reading position.
  // Only a new address should move the reader to the start of a chapter.
  const lastAddress=useRef<string | null>(null);
  useEffect(()=>{
    function reveal(){
      lastAddress.current=location.href;
      let id:string;
      try {id=decodeURIComponent(location.hash.slice(1));} catch {return;}
      const target=document.getElementById(id);
      if(!target || !ref.current?.contains(target))return;
      ref.current.open=true;
      if(id==='explore-ai-atlas')target.querySelector('details')?.setAttribute('open','');
      target.scrollIntoView({block:'start'});
    }
    if(lastAddress.current!==location.href)reveal();
    window.addEventListener('hashchange',reveal);
    return ()=>window.removeEventListener('hashchange',reveal);
  },[]);
  return <details className="quiet-chapter" ref={ref} suppressHydrationWarning>
    <summary><span>{title}</span><small>{description}</small></summary>
    <div className="quiet-chapter-body">
      {chapter && <nav className="chapter-guide" aria-label={title} onClick={event=>{
        const link=(event.target as Element).closest('a');
        if(!link || event.metaKey || event.ctrlKey)return;
        const el=document.getElementById(link.hash.slice(1));
        if(!el)return;
        if(el.id==='explore-ai-atlas')el.querySelector('details')?.setAttribute('open','');
        el.tabIndex=-1;
        el.focus({preventScroll:true});
      }}>
        {guides[chapter].map(([id,name])=><Link key={id} href={'#'+id}>{name} <span aria-hidden="true">↓</span></Link>)}
      </nav>}
      {children}
      {chapter && <button className="chapter-close" type="button" onClick={()=>{
        const chapter=ref.current;
        if(!chapter)return;
        chapter.open=false;
        chapter.querySelector('summary')?.focus({preventScroll:true});
        chapter.scrollIntoView({block:'start'});
      }}>Close {chapter==='solve'?'workspace':'field notes and principles'} ↑</button>}
    </div>
  </details>;
}
