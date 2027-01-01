'use client';
import ArtGuidedLooking from './ArtGuidedLooking';
import {lookingMarkers} from '@/lib/art/looking';
import {useEffect,useState,type ReactNode} from 'react';
import type {ArtPainting} from '@/lib/art/collection';
import type {ArtAnnotation,DetailImage} from '@/lib/art/curation';
import ArtViewer from './ArtViewer';
import {useArtHiddenImageRequest} from './useArtHiddenImageRequest';
import ArtSave from './ArtSave';
import ArtObservationNotebook from './ArtObservationNotebook';
import {ArtNotes,ArtVisit} from './ArtPersonalTools';
import {useArtPersonal} from './useArtPersonal';
import {ArtContextTools,ArtConcern} from './ArtLearningTools';
export default function ArtPaintingScene({painting:p,editorialLead,children,annotations,detailImage,argument,curatorOpening,caption,reverseImage,readingControls}:{readingControls?:ReactNode;reverseImage?:DetailImage;painting:ArtPainting;caption?:ReactNode;editorialLead?:string;argument?:string;curatorOpening?:string;children?:ReactNode;annotations?:ArtAnnotation[];detailImage?:DetailImage}){
 const {personal,ready}=useArtPersonal(),[lookFirst,setLookFirst]=useState(false),[guided,setGuided]=useState(false),[revealed,setRevealed]=useState(false);
 useEffect(()=>{const show=(event:Event)=>{if((event as CustomEvent<{id:string}>).detail?.id===p.id)setGuided(true);};window.addEventListener('dai-art-highlight',show);return()=>window.removeEventListener('dai-art-highlight',show);},[p.id]);
 const [passage,setPassage]=useState("");
 useEffect(()=>{
   function remember(event:MouseEvent){
     const control=(event.target as HTMLElement).closest(".art-return-artwork");
     if(!control)return;
     const paragraphs=Array.from(control.closest("section")?.querySelectorAll<HTMLElement>("p[id]")??[]);
     const target=paragraphs.find(el=>el.getBoundingClientRect().bottom>0);
     setPassage(target?.id||control.closest("section")?.id||"");
   }
   document.addEventListener("click",remember);
   return ()=>document.removeEventListener("click",remember);
 },[]);
 const gated=!!p.contentNote&&(!ready||!!personal.hideSensitiveImages)&&!revealed;const {revealButtonRef,notice:hiddenNotice,clearNotice}=useArtHiddenImageRequest(p.id,gated,'Show this painting');
 const record=<>{passage&&<a className="art-to-passage" href={"#"+passage}>Back to my paragraph ↓</a>}{caption??<><strong>{p.image?"Whole painting · original composition":"Reference-only work · institutional image linked"}.</strong> {p.credit} · {p.rights}<br/><a href={p.imageSource} target="_blank" rel="noreferrer">Image source & reuse details ↗</a></>}</>;
 return <><ArtVisit id={p.id}/><div className="art-looking-controls"><button aria-pressed={lookFirst} onClick={()=>setLookFirst(!lookFirst)}>{lookFirst?'Show the introduction':'Look first, read second'}</button>{!!p.image&&!gated&&<button aria-pressed={guided} onClick={()=>setGuided(!guided)}>{guided?((annotations??lookingMarkers[p.id])?.length?'Hide image markers':'Hide looking prompt'):'Where should I look?'}</button>}<span>Take as long as you like.</span></div>
 <div className="art-detail-layout"><figure className="art-main-painting" id="work-image" tabIndex={-1} onClickCapture={event=>{if((event.target as HTMLElement).closest('a')?.getAttribute('href')==='#work-description')setLookFirst(false);}}>{!p.image?<div className="art-image-reference"><p className="art-kicker">IMAGE AVAILABLE THROUGH THE INSTITUTION</p><h2>See the work at its source.</h2><p>The full study is here. We link to the institution’s image because permission to reproduce it here has yet to be established.</p><a href={p.imageSource} target="_blank" rel="noreferrer">View {p.title} at the institution ↗</a><p>The image opens in a new tab. Choose one detail there, then return to compare what you saw with the essay.</p></div>:gated?<div className="art-subject-gate"><h2>Image hidden by your viewing preference</h2><p>{p.contentNote}</p><button ref={revealButtonRef} onClick={()=>{setRevealed(true);clearNotice();}}>Show this painting</button>{hiddenNotice&&<p role="status">{hiddenNotice}</p>}<p>This is a subject notice, not a missing image. Show this painting here, or change your preference in Viewing comfort. The full essay remains available.</p></div>:<ArtViewer caption={record} reverseImage={reverseImage} painting={p} guided={guided} annotations={annotations} detailImage={detailImage}/>}{(!p.image||gated)&&<figcaption>{record}</figcaption>}</figure>
 <div className="art-painting-story">{p.contentNote&&!gated&&<details className="art-subject-context"><summary>About this painting’s subject</summary><p>{p.contentNote}</p></details>}{lookFirst?<div className="art-look-first"><p className="art-kicker">A MOMENT BEFORE THE EXPLANATION</p><h2>What catches your eye?</h2><p>{p.question}</p><p>Find two details that seem connected. What draws your eye from one to the other?</p><button onClick={()=>setLookFirst(false)}>Read the introduction when ready →</button></div>:<><p className="art-kicker">THE WORK IN FOCUS</p><h2>{p.question}</h2><p className="art-story-lead">{editorialLead??p.story}</p>{editorialLead&&<a className="art-essay-entry" href="#essay">Read the full essay ↓</a>}</>}
 {!lookFirst&&readingControls}<ArtSave id={p.id}/>{!lookFirst&&curatorOpening&&<details className="art-curator-opening"><summary>A curator’s opening · why stay with this work?</summary><p>{curatorOpening}</p><p className="art-small">An editorial invitation to look, not a quotation from the artist or museum.</p></details>}{argument&&argument!==editorialLead&&<details className="art-argument"><summary>The central argument · when you are ready</summary><p>{argument}</p><p className="art-small">An editorial interpretation to test, not a prescribed response.</p></details>}{!!p.image&&!gated&&annotations&&<ArtGuidedLooking id={p.id} points={annotations}/>}<details className="art-secondary-tools" open={guided}><summary>Looking tools & artwork record</summary><section><h3>Closer looking · how does it work?</h3><p>{p.how}</p><ol>{p.details.map(d=><li key={d}>{d}</li>)}</ol></section><ArtContextTools painting={p}/><ArtConcern painting={p}/><section className="art-work-record"><h3>When, where & the original work</h3><dl><dt>Date</dt><dd>{p.date}</dd><dt>Medium</dt><dd>{p.medium}</dd><dt>Collection / setting</dt><dd>{p.location}</dd>{p.dimensions&&<><dt>Dimensions</dt><dd>{p.dimensions}</dd></>}</dl><p>The recorded collection is not a promise that it is on display.</p></section></details><details className="art-writing-tools"><summary>Write about this painting</summary><p>Keep a personal note, record how your observation changes, or develop an argument. All three are optional.</p><div id="observation-journal"><ArtObservationNotebook painting={p} reverse={reverseImage}/></div><div id="personal-thought"><ArtNotes id={p.id} question={p.question}/></div><a href="/study/art/arguments">Develop an argument →</a></details>{!lookFirst&&children}</div></div></>;
}
