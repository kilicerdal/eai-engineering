'use client';
import {galleryLight} from './galleryLight';
/* eslint-disable @next/next/no-img-element -- Original and higher-resolution public-domain reproductions retain their proportions. */
import {type ReactNode,useEffect,useId,useRef,useState} from 'react';
import {imageViewFromUrl,type ImageView} from '@/lib/art/image-view';
import ArtZoomSurface from './ArtZoomSurface';
import type {ArtPainting} from '@/lib/art/collection';
import type {ArtAnnotation,DetailImage} from '@/lib/art/curation';
import {lookingMarkers} from '@/lib/art/looking';
import {compositionDiagrams} from '@/lib/art/composition';
export default function ArtViewer({painting:originalPainting,caption,guided=false,annotations,detailImage,reverseImage,imageLoading='eager'}:{caption?:ReactNode;imageLoading?:'eager'|'lazy';reverseImage?:DetailImage;painting:ArtPainting;guided?:boolean;annotations?:ArtAnnotation[];detailImage?:DetailImage}){
 const Caption=caption?'figcaption':'div';
 const detailCaptionId=useId();const objectLabel=originalPainting.workType==='drawing'||originalPainting.workType==='print'?'sheet':'painting';
 const [side,setSide]=useState<'front'|'back'>('front');const painting=side==='back'&&reverseImage?{...originalPainting,image:reverseImage.image,width:reverseImage.width,height:reverseImage.height,alt:'Back (verso) of '+originalPainting.title+(reverseImage.caption?' · '+reverseImage.caption:''),imageSource:reverseImage.source}:originalPainting;
 const returnScroll=useRef<number|null>(null),returnFocus=useRef<HTMLElement|null>(null),imageNode=useRef<HTMLImageElement>(null),ref=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),[zoom,setZoom]=useState(false),[opened,setOpened]=useState(false),[selected,setSelected]=useState<number|null>(null),[failed,setFailed]=useState(false),[imageFailed,setImageFailed]=useState(false),[overlay,setOverlay]=useState(false),[focus,setFocus]=useState<{x:number;y:number}|null>(null),[sharedView,setSharedView]=useState<ImageView|null>(null),[hiddenTools,setHiddenTools]=useState(false);
 useEffect(()=>{const front=imageViewFromUrl(location.search,originalPainting.id),back=reverseImage?imageViewFromUrl(location.search,originalPainting.id+'-verso'):null,view=front??back;if(view)queueMicrotask(()=>{setSide(back?'back':'front');setSharedView(view);setOpened(true);setZoom(view.scale>1);returnFocus.current=trigger.current;returnScroll.current=window.scrollY;ref.current?.showModal();});},[originalPainting.id,reverseImage]);
 const diagram=compositionDiagrams[painting.id],frontMarkers=annotations??lookingMarkers[painting.id],markers=side==='front'?frontMarkers:undefined,high=side==='front'&&opened&&zoom&&detailImage&&!failed;
 useEffect(()=>{function inspect(event:Event){const d=(event as CustomEvent<{id:string;x:number;y:number}>).detail;if(d?.id!==painting.id)return;returnScroll.current=window.scrollY;returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setSide('front');setOpened(true);setZoom(true);setFocus({x:d.x,y:d.y});ref.current?.showModal();}window.addEventListener('dai-art-inspect',inspect);return()=>window.removeEventListener('dai-art-inspect',inspect);},[painting.id]);
 useEffect(()=>{function highlight(event:Event){const d=(event as CustomEvent<{id:string;index:number}>).detail;if(d?.id===painting.id&&Number.isInteger(d.index)&&frontMarkers&&d.index>=0&&d.index<frontMarkers.length){setSide('front');setSelected(d.index);};}window.addEventListener('dai-art-highlight',highlight);return()=>window.removeEventListener('dai-art-highlight',highlight);},[painting.id,frontMarkers]);
 useEffect(()=>{
   const image=imageNode.current;
   if(image?.complete&&!image.naturalWidth)queueMicrotask(()=>setImageFailed(true));
   else galleryLight(image);
 },[]);
 const highlight=guided&&!imageFailed&&selected!==null?markers?.[selected]:undefined;
 function close(){ref.current?.close();setOpened(false);setZoom(false);setFocus(null);setSharedView(null);setHiddenTools(false);(returnFocus.current?.isConnected?returnFocus.current:trigger.current)?.focus({preventScroll:true});if(returnScroll.current!==null)window.scrollTo({top:returnScroll.current,behavior:'instant'});}
 return <>{reverseImage&&<div className="art-tool-row" role="group" aria-label="Sides of the sheet"><button aria-pressed={side==='front'} onClick={()=>{setSide('front');setImageFailed(false);setFailed(false);setSelected(null);}}>Front (recto)</button><button aria-pressed={side==='back'} onClick={()=>{setSide('back');setImageFailed(false);setFailed(false);setSelected(null);}}>Back (verso)</button><p>Two sides of the same object; each is shown as separately photographed by the source collection.</p></div>}
 <div className="art-wall" data-sheet={objectLabel==='sheet'||undefined}><div className="art-marked-image" style={{maxWidth:Math.round(painting.width/painting.height*740)+'px',width:`min(100%, ${painting.width/painting.height*58}vh)`}}><div className="art-view-trigger" style={{aspectRatio:`${painting.width} / ${painting.height}`}}><img style={{cursor:"zoom-in"}} onClick={()=>trigger.current?.click()} ref={imageNode} onLoad={e=>galleryLight(e.currentTarget)} src={painting.image} width={painting.width} height={painting.height} alt={painting.alt} loading={imageLoading} fetchPriority={imageLoading==='lazy'?'auto':'high'} onError={()=>setImageFailed(true)}/>{imageFailed&&<p role="status" className="art-image-load-error">The reproduction could not load. <a href={painting.imageSource} target="_blank" rel="noreferrer">Open its source record ↗</a>. Your study and notes remain available. <button onClick={()=>{setImageFailed(false);if(imageNode.current)imageNode.current.src=painting.image+"?retry="+Date.now();}}>Retry image</button></p>}</div>{!imageFailed&&overlay&&diagram&&<svg className="art-composition-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={diagram.title+' · editorial schematic, not a measured tracing'}>{diagram.paths.map((p,i)=><g key={i}><title>{p.label}</title><path d={p.d} fill="none" stroke="#223d30" strokeWidth="1"/><path d={p.d} fill="none" stroke="#fff5cd" strokeWidth=".45"/></g>)}</svg>}
   {highlight&&selected!==null&&<>
   <span aria-hidden="true" className="art-detail-ring" style={{left:highlight.x+'%',top:highlight.y+'%'}}/>
   <span aria-hidden="true" className="detail-callout" data-side={highlight.x<50?'left':'right'}
     style={{top:highlight.y+'%',width:`max(0px, calc(${Math.min(highlight.x,100-highlight.x)}% - var(--ring-radius)))`}}><b>{selected+1}</b></span>
   </>}
 </div></div>
 <dialog className={"art-viewer"+(hiddenTools?" art-viewer-tools-hidden":"")} ref={ref} aria-label={`${painting.title} · fullscreen artwork`} onCancel={e=>{e.preventDefault();close();}}><button className="art-viewer-toolbar-toggle" aria-pressed={hiddenTools} onClick={()=>setHiddenTools(!hiddenTools)}>{hiddenTools?'Show image controls':'Hide image controls'}</button><div className="art-viewer-tools"><strong>{painting.title}</strong><button onClick={()=>{setSharedView(null);setZoom(!zoom)}} aria-pressed={zoom}>{zoom?`Fit whole ${objectLabel}`:'Look closer'}</button><button onClick={close}>Close ✕</button></div><div className={`art-viewer-canvas ${zoom?'is-zoomed':''}`}>{opened&&<ArtZoomSurface src={high?detailImage.image:painting.image} width={high?detailImage.width:painting.width} height={high?detailImage.height:painting.height} alt={painting.alt} zoom={zoom} initialView={sharedView} shareId={originalPainting.id+(side==='back'?'-verso':'')} onError={()=>setFailed(true)} focus={focus}/>}</div><p role={failed?"status":undefined}>{failed&&"The enlarged source could not load; the standard reproduction is shown when available. "}{high?`${detailImage.width} × ${detailImage.height} pixels · Higher-resolution reproduction`:`${painting.width} × ${painting.height} pixels`}. Enlarging beyond this resolution cannot reveal new detail. <a href={painting.imageSource} target="_blank" rel="noreferrer">Full source image & reuse details ↗</a></p><p>{painting.credit} · {painting.rights}.</p></dialog>
 <Caption>{caption}
 <div className="art-view-caption">
   {!imageFailed&&guided&&!!markers?.length&&<div role="group" aria-label="Curator’s details" className="art-detail-choices">
     <span className="art-small">Curator’s details</span>
     {markers.map((_,i)=><button key={i} className="art-image-marker"
       aria-label={`Detail ${i+1}: ${annotations?.[i]?.title??painting.details[i]}`}
       aria-pressed={selected===i} aria-controls={highlight?detailCaptionId:undefined}
       onClick={()=>setSelected(selected===i?null:i)}>{i+1}</button>)}
   </div>}
   <button className="art-fullscreen-button" ref={trigger} disabled={imageFailed} onClick={()=>{returnScroll.current=window.scrollY;returnFocus.current=trigger.current;setOpened(true);ref.current?.showModal();}} aria-label={`View fullscreen ↗ · ${painting.title}`}>View fullscreen ↗</button></div>
 {guided&&!markers?.length&&<aside className="written-looking" role="status">
    <strong>Look closely at this {objectLabel}</strong>
    <p>{painting.id==="monet-04"?"Follow the roof beams until they disappear into steam. Where does the structure become hard to read?":painting.details[0]||painting.question}</p>
 </aside>}
 {reverseImage&&<p className="art-side-caption" role="status"><strong>{side==='back'?'Back (verso)':'Front (recto)'}.</strong> {side==='back'?reverseImage.caption:originalPainting.title}</p>}
 {highlight&&selected!==null&&<div className="art-marker-caption" id={detailCaptionId} role="status"><strong>{annotations?.[selected].title??`Detail ${selected+1}`}</strong><p>{annotations?.[selected].text??painting.details[selected]}</p><p className="art-small">Visual analysis · an invitation to examine the {objectLabel}, not proof of private intention.</p></div>}
 {diagram&&<div className="art-tool-row"><button aria-pressed={overlay} onClick={()=>setOverlay(!overlay)}>{overlay?'Hide composition diagram':'Composition diagram'}</button>{overlay&&<div><strong>{diagram.title}</strong><ul>{diagram.paths.map(p=><li key={p.d}>{p.label}</li>)}</ul><p className="art-small">Interpretive schematic, not a measured perspective grid or an artist’s preparatory design.</p></div>}</div>}

 </Caption></>;
}
