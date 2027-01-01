"use client";
import {useEffect,useRef,useState} from "react";
import {writeStudyCopy} from "@/lib/study-safe-storage";
import {paragraphChanges,writingParagraphs,writingExportName,type WritingBrief,type WritingSnapshot} from "@/lib/writing-workbench";

const KEY="eai-writing-workbench-v1";
type Draft = WritingSnapshot & { updatedAt?:number; checkpoints: WritingSnapshot[] };
type Library = {drafts:Draft[];brief:WritingBrief;budget:number;paragraphBudgets?:Record<string,number>};
export function downloadWritingText(name:string,text:string){const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
// Keep the existing word diff. A common sentence boundary starts a new
// pair of rows so a long insertion doesn't shift the rest of the passage.
function RevisionPair({before,after}:{before:string;after:string}) {
 const diff=paragraphChanges(before,after);
 function lines(tokens:typeof diff.before) {
   const rows=[[] as typeof tokens];
   for (const token of tokens) {
     rows[rows.length-1].push(token);
     if (!token.changed && /[.!?]["’”)]?$/.test(token.text)) rows.push([]);
   }
   return rows;
 }
 const old=lines(diff.before), current=lines(diff.after);
 return <div className="revision-pair" style={{gridTemplateRows:`auto repeat(${old.length}, auto)`}}>
   <div><strong>Checkpoint</strong>
     {before ? old.map((line,i)=><p key={i}>{line.map((s,j)=>s.changed?<del key={j}>{s.text}</del>:s.text)}</p>) : <p>No paragraph</p>}
   </div>
   <div><strong>Current</strong>
     {after ? current.map((line,i)=><p key={i}>{line.map((s,j)=>s.changed?<ins key={j}>{s.text}</ins>:s.text)}</p>) : <p>No paragraph</p>}
   </div>
 </div>;
}
export default function WritingWorkbench({title,content,ready,busy,brief,onBrief,onLoad,onRecheck}:{title:string;content:string;ready:boolean;busy:boolean;brief:WritingBrief;onBrief:(b:WritingBrief)=>void;onLoad:(title:string,content:string)=>void;onRecheck:(text:string)=>void}) {
 const [library,setLibrary]=useState<Library>({drafts:[],brief,budget:0}),[loaded,setLoaded]=useState(false),[active,setActive]=useState(""),[name,setName]=useState(""),[comparison,setComparison]=useState(""),[notice,setNotice]=useState("");
 const [checkpointName,setCheckpointName]=useState(""),[changesOnly,setChangesOnly]=useState(false),[activeChange,setActiveChange]=useState(-1);
 const copy=useRef<string|null>(null),paused=useRef(false);
 useEffect(()=>{queueMicrotask(()=>{try{const raw=localStorage.getItem(KEY);copy.current=raw;if(raw){const data=JSON.parse(raw) as Library;if(!data||!Array.isArray(data.drafts)||data.drafts.length>40||data.drafts.some(d=>typeof d.id!=="string"||typeof d.title!=="string"||typeof d.content!=="string"||!Array.isArray(d.checkpoints)||d.checkpoints.some(c=>typeof c.content!=="string"||typeof c.id!=="string"||typeof c.title!=="string"||typeof c.name!=="string"||!Number.isFinite(c.createdAt)))||!data.brief||typeof data.brief.audience!=="string"||typeof data.brief.purpose!=="string"||typeof data.brief.boundaries!=="string"||typeof data.brief.commentOnly!=="boolean"||!Number.isFinite(data.budget))throw Error();setLibrary(data);onBrief(data.brief);}}catch{paused.current=true;setNotice("Draft library could not be opened. Its saved copy is preserved. Export current writing before leaving.");}setLoaded(true);});},[onBrief]);
 function persist(next:Library){if(paused.current){setNotice("Library saving is paused. Export your writing before leaving.");return false;}try{copy.current=writeStudyCopy(localStorage,KEY,copy.current,next);setLibrary(next);setNotice("Draft library saved in this browser.");return true;}catch{paused.current=true;setNotice("Library saving paused: another tab changed it or storage is full. Export before reloading.");return false;}}
 function snapshot(label:string):WritingSnapshot{return {id:crypto.randomUUID(),name:label,title,content,createdAt:Date.now()};}
 function saveDraft(asNew=false){const label=name.trim()||title.trim()||"Untitled Essay";if(asNew||!active){if(library.drafts.length>=40){setNotice("The library holds 40 drafts. Export and remove one first.");return;}const draft={...snapshot(label),checkpoints:[]};if(persist({...library,drafts:[draft,...library.drafts],brief}))setActive(draft.id);}else persist({...library,brief,drafts:library.drafts.map(d=>d.id===active?{...d,title,content,name:label,updatedAt:Date.now()}:d)});}
 const draft=library.drafts.find(d=>d.id===active),checkpoint=draft?.checkpoints.find(c=>c.id===comparison);
 const dirty=!!draft&&(draft.title!==title||draft.content!==content);
 const paragraphs=writingParagraphs(content),oldParagraphs=writingParagraphs(checkpoint?.content||"");
 const compared=Array.from({length:Math.max(oldParagraphs.length,paragraphs.length)},(_,i)=>i),changed=compared.filter(i=>oldParagraphs[i]!==paragraphs[i]),cursor=changed.indexOf(activeChange);
 const added=compared.filter(i=>oldParagraphs[i]===undefined).length,removed=compared.filter(i=>paragraphs[i]===undefined).length,modified=changed.length-added-removed;
 function navigateChange(i:number){const n=changed[i];if(n===undefined)return;setActiveChange(n);const target=document.getElementById(`writing-change-${n}`);target?.scrollIntoView({block:"center",behavior:"smooth"});target?.focus({preventScroll:true});}
 function openDraft(id:string){if(dirty&&!window.confirm("Open another draft? The current editor is saved separately, but its library copy has not been updated."))return;const d=library.drafts.find(d=>d.id===id);setActive(id);setComparison("");setActiveChange(-1);if(d){onLoad(d.title,d.content);setName(d.name);}}

 return <section className="writing-workbench mb-6 rounded-2xl border border-white/15 bg-[#111a2b] p-5" aria-label="Revision workbench">
  <details><summary>Review brief, drafts and revisions</summary><h2 className="mt-3 text-lg font-semibold">Revision workbench</h2><p className="mt-2 text-sm text-slate-400">Keep named drafts and deliberate checkpoints. The editor still saves automatically; update this library copy when ready.</p>
  <fieldset disabled={!loaded||!ready||busy} className="mt-4 space-y-4 disabled:opacity-50">
   <div className="grid gap-3 sm:grid-cols-2"><label>Audience<input maxLength={100} value={brief.audience} onChange={e=>onBrief({...brief,audience:e.target.value})}/></label><label>Purpose<input maxLength={140} value={brief.purpose} onChange={e=>onBrief({...brief,purpose:e.target.value})}/></label></div>
   <label className="block">Editorial boundaries<input maxLength={160} placeholder="Preserve first person and technical terminology" value={brief.boundaries} onChange={e=>onBrief({...brief,boundaries:e.target.value})}/></label>
   <label className="flex items-center gap-3"><input type="checkbox" checked={brief.commentOnly} onChange={e=>onBrief({...brief,commentOnly:e.target.checked})}/>Comment only — no replacement prose</label>
   <details><summary>Draft library and checkpoints</summary><div className="mt-3 space-y-3">
    <label className="block">Draft name<input value={name} maxLength={120} onChange={e=>setName(e.target.value)}/></label>
    <div className="flex flex-wrap gap-2"><button type="button" onClick={()=>saveDraft()}>Save library copy</button><button type="button" onClick={()=>saveDraft(true)}>Save as separate draft</button><button type="button" onClick={()=>persist({...library,brief})}>Save review brief</button></div>
    {dirty&&<p role="status">Editor differs from the selected library copy. Save it before switching drafts.</p>}
    <label className="block">Open draft<select aria-label="Open draft" value={active} onChange={e=>openDraft(e.target.value)}><option value="">Current editor</option>{library.drafts.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
    <details><summary>Browse draft previews · {library.drafts.length}</summary><ul className="draft-preview-list">{library.drafts.map(d=><li key={d.id}><strong>{d.name}</strong><p className="text-xs text-slate-400">Updated {new Date(d.updatedAt??d.createdAt).toLocaleString()}</p><p>{d.content.trim().split(/\n/)[0]?.slice(0,160)||"Empty draft"}</p><button type="button" onClick={()=>openDraft(d.id)} aria-label={`Open draft ${d.name}`}>Open this draft</button></li>)}</ul></details>
    {draft&&<><label className="block">Checkpoint name<input maxLength={120} value={checkpointName} onChange={e=>setCheckpointName(e.target.value)} placeholder="For example: Before restructuring"/></label><button type="button" onClick={()=>{if(draft.checkpoints.length>=20){setNotice("Keep up to 20 checkpoints per draft; export the revision record before removing this draft.");return;}const c=snapshot(checkpointName.trim()||`Revision ${draft.checkpoints.length+1}`);if(persist({...library,brief,drafts:library.drafts.map(d=>d.id===active?{...d,title,content,updatedAt:Date.now(),checkpoints:[c,...d.checkpoints]}:d)}))setComparison(c.id);}}>Create checkpoint</button><button type="button" onClick={()=>{if(window.confirm("Remove this library draft and its checkpoints? The current editor remains available.")){if(persist({...library,drafts:library.drafts.filter(d=>d.id!==active)})){setActive("");setComparison("");}}}}>Remove library draft</button>
    <label className="block">Compare with checkpoint<select aria-label="Compare with checkpoint" value={comparison} onChange={e=>setComparison(e.target.value)}><option value="">Choose checkpoint</option>{draft.checkpoints.map(c=><option key={c.id} value={c.id}>{c.name} · {new Date(c.createdAt).toLocaleString()}</option>)}</select></label></>}
    {checkpoint&&<div><p className="mb-3 text-sm text-slate-400">Paragraphs are paired by position; insertion or removal can shift later pairs. Removed words are struck through; added words are underlined. Very long paragraphs are marked as a whole.</p><p role="status" className="my-3">Revision summary: {modified} changed, {added} added, {removed} removed paragraphs.</p><label><input type="checkbox" checked={changesOnly} onChange={e=>setChangesOnly(e.target.checked)}/>Show changed paragraphs only</label><div className="my-3 flex flex-wrap items-center gap-2"><button type="button" disabled={cursor<=0} onClick={()=>navigateChange(cursor-1)}>Previous change</button><span>{cursor>=0?`Change ${cursor+1} of ${changed.length}`:`${changed.length} changes`}</span><button type="button" disabled={!changed.length||cursor===changed.length-1} onClick={()=>navigateChange(cursor+1)}>Next change</button></div>{(changesOnly?changed:compared).map(i=><article key={i} id={`writing-change-${i}`} data-revision={(cursor===-1?changed[0]:activeChange)===i||undefined} tabIndex={-1} className="my-3 rounded-xl border border-white/15 p-3"><h3>Paragraph {i+1} · {oldParagraphs[i]===paragraphs[i]?"Unchanged":!oldParagraphs[i]?"Added":!paragraphs[i]?"Removed":"Changed"}</h3><RevisionPair before={oldParagraphs[i]??""} after={paragraphs[i]??""}/>{oldParagraphs[i]!==undefined&&oldParagraphs[i]!==paragraphs[i]&&<button type="button" onClick={()=>{const next=[...paragraphs];next[i]=oldParagraphs[i];setActiveChange(-1);onLoad(title,next.join("\n\n"));}}>Restore paragraph {i+1}</button>}</article>)}<button type="button" onClick={()=>onRecheck(`Original criticism / checkpoint context:\n${checkpoint.content.slice(0,700)}\nCheck whether the current revision addresses that earlier version's weaknesses. Distinguish verified improvements from remaining issues.`)}>Recheck current revision</button></div>}
   </div></details>
   <details><summary>Paragraph word budgets</summary><label className="mt-3 block">Target words per paragraph (0 = no target)<input type="number" min={0} max={10000} value={library.budget} onChange={e=>persist({...library,brief,budget:Math.max(0,Math.min(10000,Number(e.target.value)))})}/></label>{paragraphs.map((p,i)=>{const n=p.trim().split(/\s+/).length,key=`${active||"editor"}:${i}`,target=library.paragraphBudgets?.[key]??library.budget;return <div key={i} className="my-3"><p>Paragraph {i+1}: {n} words{target>0?` / ${target} target${n>target?" — over target":""}`:""}</p>{target>0&&<div className="paragraph-scale" aria-hidden="true" style={{"--measure":Math.min(100,75*n/target)+"%" } as React.CSSProperties}><span/></div>}<label>Paragraph {i+1} target<input aria-label={`Paragraph ${i+1} target`} type="number" min={0} max={10000} value={target} onChange={e=>persist({...library,brief,paragraphBudgets:{...library.paragraphBudgets,[key]:Math.max(0,Math.min(10000,Number(e.target.value)))}})}/></label></div>;})}</details>
   <details><summary>Export choices</summary><p className="my-2 text-sm text-slate-400">Draft exports contain only the title and essay. Review reports are available with the coach. Revision records include private checkpoint text.</p><button type="button" onClick={()=>downloadWritingText(writingExportName(title,"draft"),`${title}\n\n${content}`)}>Export draft only</button><button type="button" disabled={!draft} onClick={()=>downloadWritingText(writingExportName(title,"revisions"),[`${title}\n\nCURRENT\n${content}`,...(draft?.checkpoints||[]).map(c=>`${c.name} · ${new Date(c.createdAt).toISOString()}\n${c.content}`)].join("\n\n---\n\n"))}>Export revision record</button></details>
  </fieldset>{notice&&<p role="status" className="mt-3 text-sm text-amber-200">{notice}</p>}</details>
 </section>;
}
