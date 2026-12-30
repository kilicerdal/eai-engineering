"use client";
import {useEffect,useState} from "react";
export default function Chapters({chapters}:{chapters:string[][]}){
 const [current,setCurrent]=useState(0);
 useEffect(()=>{
 const sections=chapters.map(([id])=>document.getElementById(id));
 function update(){
 let index=0;
 sections.forEach((item,i)=>{if(item && item.getBoundingClientRect().top<=window.innerHeight*.35)index=i});
 setCurrent(index);
 }
 update();
 window.addEventListener("scroll",update,{passive:true});
 return ()=>window.removeEventListener("scroll",update);
 },[chapters]);
 return <nav className="chapter-bar" aria-label="Release Intelligence chapters">
 <a href="#ri-top">↑ <span>Release Intelligence</span></a>
 <details onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false}}>
 <summary>{current+1} / {chapters.length}　{chapters[current][1]}</summary>
 <div>{chapters.map(([id,title],i)=><a key={id} href={"#"+id} aria-current={current===i?"location":undefined} onClick={e=>{const list=e.currentTarget.closest("details");if(list)list.open=false}}>{i+1}　{title}</a>)}</div>
 </details>
 <a href={current+1<chapters.length?"#"+chapters[current+1][0]:"#ri-top"}>{current+1<chapters.length?"Next ↓":"Top ↑"}</a>
 <progress value={current+1} max={chapters.length} aria-label="Current chapter"/>
 </nav>
}
