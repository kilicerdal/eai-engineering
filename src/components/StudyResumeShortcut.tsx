"use client";
import {createPortal} from "react-dom";
import StudyMark from "./StudyMark";
import {useEffect,useState} from "react";
import {projectSavedWork} from '@/lib/your-space';
import {readingBooks} from '@/lib/study-reading';
import {openStudyWork} from "@/lib/study-open-work";
import {restoreJourney} from "@/lib/study-progress";
import {DAILY_SESSION_KEY,openDailySession,readDailyRecord} from "@/lib/study-daily-session";
import {loadMaterialLibrary} from "@/lib/study-material-files";
import {siteRoom} from "@/lib/site-rooms";

/** Navigation only: never starts a session or sends a saved draft. */
export default function StudyResumeShortcut({art}:{art:{id:string;title:string;image?:string}[]}){
 const [footer,setFooter]=useState<HTMLElement|null>(null);
 const [destination,setDestination]=useState<{href:string;title:string;detail:string;room:string;image?:string;at?:number;other?:{name:string;href:string}}|null>(null);
 useEffect(()=>{let cancelled=false,revision=0;
  function read(key:string){try{return JSON.parse(localStorage.getItem(key)||"null");}catch{return null;}}
  function refresh(){setFooter(document.getElementById('back-to-study'));const current=++revision,now=Date.now();let at:number|undefined,href:string|null=null,title="Your learning",detail="Return to your saved work.";
   const {continueItem:saved,recent}=projectSavedWork(k=>localStorage.getItem(k),readingBooks,now);
   const work=openStudyWork(read("eai-study-conversations-v1"),read("eai-exam-prep-v1"),now)[0];
   if(saved||work){const latest=work&&(!saved||work.updatedAt>saved.at)?work:saved!;at='at' in latest?latest.at:latest.updatedAt;href=latest.href;title=latest.title;detail=latest.detail;}
   if(!href)try{const raw=read(DAILY_SESSION_KEY);if(raw&&openDailySession(readDailyRecord(raw),now)){href="#my-learning";title="Your daily session";detail="Continue the session you started.";}}
   catch{/* Keep unreadable records untouched. */}
   if(!href){const journey=restoreJourney(read("eai-goal-journey-v1"));if(journey?.accepted){href="#my-learning";title="Your learning plan";detail="Return to the plan you accepted.";}}
   const personal=read('dai-art-personal-v1');
   const painting=personal?.version===1&&Array.isArray(personal.recent)?art.find(p=>p.id===personal.recent[0]):undefined;
   if(!href&&painting){href='/study/art/painting/'+painting.id;title=painting.title;detail='Return to the last painting you studied.';}
   if(!href){const data=projectSavedWork(k=>localStorage.getItem(k),readingBooks,now);if(data.mapItems.length||data.discoveries.length){href='/your-space';title="Your saved work";detail="Choose from the work you have kept across rooms.";}}
   if(!cancelled&&href){const path=href.startsWith('#')?'/study':new URL(href,window.location.origin).pathname;const room=siteRoom(path)?.name??(path==='/your-space'?'Your Space':'Learning Studio');const alternate=recent.find(entry=>entry.status!=="Completed" && entry.href.startsWith('/study/') && entry.href!==href && siteRoom(entry.href.split(/[?#]/)[0])?.name!==room);
    const name=alternate&&siteRoom(alternate.href.split(/[?#]/)[0])?.name;
    setDestination({href,title,detail,room,at,image:href.startsWith('/study/art/painting/')?painting?.image:undefined,other:alternate&&name?{name,href:alternate.href}:undefined});}
   else if(!href)setDestination(null);
   if(!href)void loadMaterialLibrary().then(library=>{if(!cancelled&&revision===current&&library.documents.length)setDestination({href:"/study/materials",title:"Your materials",detail:"Return to the sources in your library.",room:"Your Materials"});}).catch(()=>{});
  }
  queueMicrotask(refresh);window.addEventListener("eai-study-progress-change",refresh);window.addEventListener("storage",refresh);window.addEventListener("focus",refresh);window.addEventListener("dai-browser-save",refresh);
  return()=>{cancelled=true;window.removeEventListener("eai-study-progress-change",refresh);window.removeEventListener("storage",refresh);window.removeEventListener("focus",refresh);window.removeEventListener("dai-browser-save",refresh);};
 },[art]);
 const closing=footer&&createPortal(<a href={destination?.href||'#learning-rooms'}>{destination?'Return to '+destination.title:'Choose your next room'} →</a>,footer);
 if(!destination)return <>{closing}
  <div className="study-resume-shortcut"><a href="/study/art#collection">Explore a painting <span aria-hidden="true">→</span></a></div>
  <a href="#learning-rooms" className="studio-hero-scroll">Choose a room <span aria-hidden="true">↓</span></a>
 </>;
 return <div className="study-resume-shortcut">{closing}<div className="study-ticket"><span className="studio-resume-context"><StudyMark href={destination.href} image={destination.image}/><span className="studio-resume-room">{destination.room}{!!destination.at&&<> · Last active {new Date(destination.at).toLocaleDateString(undefined,{month:"short",day:"numeric"})}</>}</span><strong>{destination.title}</strong><span>{destination.detail}</span></span><a href={destination.href} aria-label={`Continue learning in ${destination.room}: ${destination.title}`}>Continue in {destination.room} <span aria-hidden="true">→</span></a></div>{destination.other&&<a href={destination.other.href} className="resume-all-work">Resume {destination.other.name} →</a>}<a href="#learning-rooms" className="resume-all-work">Start something new <span aria-hidden="true">↓</span></a><a href="/your-space" className="resume-all-work">All saved work <span aria-hidden="true">→</span></a></div>;
}
