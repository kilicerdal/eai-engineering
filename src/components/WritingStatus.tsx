'use client';
import {useEffect,useId,useState} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import {writingRegistry} from '@/lib/writing-registry';
import {saveGuidance} from '@/lib/save-guidance';
import {saveLabel,type SaveState} from '@/lib/welcome';
export function useWritingStatus(dirty:boolean,error=''){const id=useId();useEffect(()=>{if(!dirty)return;const protect=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};window.addEventListener('beforeunload',protect);return()=>window.removeEventListener('beforeunload',protect);},[dirty]);useEffect(()=>{writingRegistry.update(id,dirty,!!error);window.dispatchEvent(new CustomEvent('eai-writing-status',{detail:{id,dirty,error}}));return()=>{writingRegistry.clear(id);window.dispatchEvent(new CustomEvent('eai-writing-status',{detail:{id,dirty:false,error:''}}));};},[id,dirty,error]);}
export default function WritingStatus({children}:{children?:import('react').ReactNode}={}){const path=usePathname(),[state,setState]=useState<SaveState>({drafts:{},issues:{},confirmed:false});useEffect(()=>{queueMicrotask(()=>setState(s=>({...s,confirmed:false})));},[path]);useEffect(()=>{function saved(e:Event){const d=(e as CustomEvent).detail;if(typeof d?.key!=='string'||typeof d.ok!=='boolean')return;setState(s=>({...s,confirmed:d.ok||s.confirmed,issues:{...s.issues,[d.key]:!d.ok}}));}function writing(e:Event){const d=(e as CustomEvent).detail;if(typeof d?.id!=='string'||typeof d.dirty!=='boolean')return;setState(s=>({...s,drafts:{...s.drafts,[d.id]:d.dirty},issues:{...s.issues,['writer:'+d.id]:!!d.error}}));}window.addEventListener('dai-browser-save',saved);window.addEventListener('eai-writing-status',writing);return()=>{window.removeEventListener('dai-browser-save',saved);window.removeEventListener('eai-writing-status',writing);};},[]);
 const label=saveLabel(state);
 const study=path==='/study'||path.startsWith('/study/');
 const warning=label==='Saving needs attention'||label==='Unsaved changes';
 return <aside id={study?'study-saving-status':undefined} className={study?'browser-save-status studio-saving-panel':'browser-save-status'} aria-label="Browser save status">
  <p role="status"><strong>{label}</strong></p>
  {warning&&<p>{saveGuidance[label]}</p>}
  <details>
   <summary>{study?'Saving and recovery':'Saving details & recovery'}</summary>
   {!warning&&<p>{study&&state.confirmed?<><span>Latest browser save confirmed.</span> Follow each activity for its own save status.</>:saveGuidance[label]}</p>}
   {study?<Link href="/study/account">Manage account copies and download a saved backup →</Link>:<Link href="/your-space#saving">Download a backup · room options →</Link>}
   {children}
  </details>
 </aside>;
}
