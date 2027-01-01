'use client';
import Image from 'next/image';
import {useRef,useState} from 'react';
import InstrumentIcon from './InstrumentIcon';

const rooms=[
 ['Reading Room','reading','book','/collection/stacks.webp','A lamp among the stacks'],
 ['Art Room','art','gallery','/images/art/monet-01.webp','Claude Monet · Impression, Sunrise'],
 ['Curiosity Room','curiosity','prism','/images/study/04-observatory-v1.webp','The observatory'],
 ['Nobel Stories','nobel','medal','/collection/astrolabe.svg','The instruments of discovery'],
 ['AI Tutor','tutor','voice','/images/study/02-study-v1.webp','The study'],
 ['SAT & PSAT','exams','stopwatch','/images/study/01-academy-v1.webp','The academy'],
 ['Certification Studio','certifications','study','/collection/armillary.svg','An armillary sphere'],
 ['Your materials','materials','folio','/collection/desk.webp','The worktable'],
 ['Writing Studio','writing','dividers','/images/heritage/city-in-the-drips.webp','The city in the drips']
] as const;

export default function StudioAtlas(){
 const [index,select]=useState(1);
 const dialog=useRef<HTMLDialogElement>(null);
 const [name,path,,,caption]=rooms[index];
 return <>
   <button className="atlas-open" type="button" aria-haspopup="dialog" onClick={event=>{
     // Touch activation may leave the document body focused when the dialog opens.
     event.currentTarget.focus({preventScroll:true});
     dialog.current?.showModal();
   }}>
    <InstrumentIcon mark="compass"/> Room map
   </button>
   <dialog ref={dialog} aria-label="Learning Studio map" className="studio-atlas" onClick={event=>{if(event.target===dialog.current)dialog.current.close();}}>
    <div>
     <header><span>The Learning Studio</span><button onClick={()=>dialog.current?.close()}>Close ×</button></header>
     <div className="plan-view">
      <div className="plan-arch" data-room={path}>
       <Image src={rooms[index][3]} unoptimized alt="" fill/>
       <small>{caption}</small>
      </div>
      <div className="plan-floor" role="group" aria-label="Preview rooms">
       {rooms.map(([title,,icon],i)=><button key={title} type="button" aria-pressed={index===i} onClick={()=>select(i)} onFocus={()=>select(i)}>
        <InstrumentIcon mark={icon}/><span>{title}</span>
       </button>)}
      </div>
     </div>
     <a href={'/study/'+path}>Enter {name} →</a>
    </div>
   </dialog>
 </>
}
