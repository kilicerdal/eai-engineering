'use client';
import {useEffect,useRef,type ReactNode} from 'react';

/** Keep deep links reachable without moving focus away from a later keyboard action. */
export default function QuietChapter({title,description,children}:{title:string;description:string;children:ReactNode}){
 const ref=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
  function reveal(){
   let id: string;
   try { id=decodeURIComponent(location.hash.slice(1)); } catch { return; }
   const target=document.getElementById(id);
   if(!target || !ref.current?.contains(target)) return;
   ref.current.open=true;
   target.scrollIntoView({block:'start'});
  }
  reveal();
  window.addEventListener('hashchange',reveal);
  return ()=>window.removeEventListener('hashchange',reveal);
 },[]);
 return <details className="quiet-chapter" ref={ref} suppressHydrationWarning><summary><span>{title}</span><small>{description}</small></summary><div className="quiet-chapter-body">{children}</div></details>;
}
