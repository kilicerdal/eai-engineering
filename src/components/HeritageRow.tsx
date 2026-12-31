import Image from 'next/image';
import type { ReactNode } from 'react';
import ArtworkViewer from './ArtworkViewer';

export default function HeritageRow({id,scene,caption,reverse=false,projects=false,imageWidth=1672,imageHeight=941,overlay,children}:{id?:string;scene:string;caption:string;reverse?:boolean;projects?:boolean;imageWidth?:number;imageHeight?:number;overlay?:ReactNode;children:ReactNode}){
 const [place,concept]=caption.split(' · ');
 return <div id={id} className={`heritage-row${reverse?' heritage-row--reverse':''}${projects?' heritage-row--projects':''}`}>
  <figure className="heritage-row-picture"><Image src={`/images/heritage/${scene}.webp`} alt={caption} width={imageWidth} height={imageHeight} sizes={overlay ? "(max-width:760px) 100vw, (max-width:1100px) 85vw, 55vw" : "(max-width:760px) 100vw, 55vw"} loading="lazy"/>{overlay}<figcaption><span><strong>{place}</strong>{concept && ' · '+concept}</span><ArtworkViewer id={scene}/></figcaption></figure>
  <div className="heritage-row-content">{children}</div>
 </div>;
}
