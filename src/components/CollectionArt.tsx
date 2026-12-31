"use client";
import Image from "next/image";
import {useRef,useState} from "react";

export default function CollectionArt({title,src,caption}:{title:string;src:string;caption:string}){
 const [opened,setOpened]=useState(false); const dialog=useRef<HTMLDialogElement>(null);
 return <div className="edition-art">
  <button aria-haspopup="dialog" onClick={()=>{setOpened(true);dialog.current?.showModal()}} aria-label={"View artwork · "+title}>⛶ <span>{title}</span></button>
  <dialog aria-label={title} ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <button onClick={()=>dialog.current?.close()}>Close ×</button>
   {opened && <Image src={src} alt={title} width={1800} height={950} unoptimized />}
   <p><strong>{title}</strong> · {caption}</p>
  </dialog>
 </div>
}
