"use client";

import MaterialImportReview, {MaterialMetadataEditor} from "@/components/MaterialImportReview";
import MaterialRetrievalReview from "@/components/MaterialRetrievalReview";
import {materialCoverage,omittedMaterialPages,pageRanges} from "@/lib/material-editorial";
import type {MaterialExcerpt} from "@/lib/study-materials";
import LessonCheckpoint from "@/components/LessonCheckpoint";
import {CHECK_KEY,normalizeLessonChecks,checkLabel,type LessonCheck} from "@/lib/study-checkpoints";
import {selectStudyPassage,sourceStillAvailable,materialPracticeContext,materialReviewSteps} from "@/lib/study-material-practice";
import { accountConfigured } from "@/lib/study-account";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { normalizeStudyMath } from "@/lib/study-markdown";
import { importCourseFile, importCourseNotes, loadMaterialLibrary, saveMaterialLibrary } from "@/lib/study-material-files";
import { MATERIAL_HANDOFF_KEY, normalizeLessonMaterialHandoff, lessonMaterialScope, type LessonMaterialHandoff } from "@/lib/study-material-handoff";
import { MATERIAL_LIMITS, materialLocation, materialTasks, normalizeMaterialText, removeMaterialDocument, validateMaterialAnswer, validateMaterialSources, selectMaterialExcerpts, type CourseDocument, type MaterialEntry, type MaterialLibrary, materialExplanationStyles,type MaterialExplanationStyle,type MaterialSource,type MaterialTask } from "@/lib/study-materials";

type SourceView = { documentId: string; page: number; quote: string; text?: string };
function SourceViewer({ document, source, close, choose }: { document: CourseDocument; source: SourceView; close: () => void;choose:(source:MaterialSource)=>void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const highlight = useRef<HTMLElement>(null);
  const [pageNumber,setPageNumber] = useState(source.page);
  useEffect(()=>{try{sessionStorage.setItem(`dai-material-page:${document.id}`,String(pageNumber));}catch{/* The source remains usable without session storage. */}},[document.id,pageNumber]);
  useEffect(() => { dialog.current?.showModal(); highlight.current?.scrollIntoView({block:"center"}); },[]);
  const [selection,setSelection]=useState("");
  const [showOriginal,setShowOriginal]=useState(false);
  const page = document.pages.find(page => page.number === pageNumber);
  const text = normalizeMaterialText(page?.text || "");
  const quote = pageNumber === source.page ? normalizeMaterialText(source.quote) : "";
  const excerpt = normalizeMaterialText(source.text ?? text);
  const excerptStart = text.indexOf(excerpt);
  const quoteStart = quote ? excerpt.indexOf(quote) : -1;
  const index = excerptStart >= 0 && quoteStart >= 0 ? excerptStart + quoteStart : -1;
  function dismiss() {
    dialog.current?.close();
    close();
  }
  return <dialog ref={dialog} onCancel={event=>{event.preventDefault();dismiss();}} aria-labelledby="material-source-heading" className="m-auto max-h-[85vh] w-[92vw] max-w-3xl overflow-y-auto rounded-2xl border border-cyan-300/25 bg-[#101827] p-6 text-white shadow-2xl backdrop:bg-slate-950/80">
    <div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">SOURCE TEXT</p><h3 id="material-source-heading" className="mt-2 break-words text-lg font-semibold">{document.name}</h3></div><button type="button" onClick={dismiss} className="shrink-0 rounded-lg border border-white/20 px-3 py-2 text-sm">Close source</button></div>
    <label className="mt-5 flex items-center gap-3 text-sm text-slate-300">{document.kind === "pdf" ? "PDF page" : "Notes section"}<select aria-label="Source location" value={pageNumber} onChange={event=>{setPageNumber(Number(event.target.value));setSelection("");}} className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-white">{document.pages.map(page=><option key={page.number} value={page.number}>{page.number}</option>)}</select></label>
    {page?.label&&<p className="mt-2 text-sm">PDF position {page.number} / printed page {page.label}</p>}
    {page?.originalText&&<label className="mt-3 block text-sm"><input type="checkbox" checked={showOriginal} onChange={e=>setShowOriginal(e.target.checked)}/>Show original extraction</label>}
    {showOriginal&&<pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-words text-sm">{page?.originalText}</pre>}
    <p className="mt-3 text-xs leading-5 text-slate-500">Extracted text from your material. PDF layout, images, and complex notation may not be preserved.</p>
    <details className="mt-3 text-sm"><summary>Structured extraction: line breaks and lists</summary><pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-slate-950 p-3">{page?.text}</pre></details>
    <details className="source-study-picker"><summary>Choose a passage to study</summary><p>Select 30–1,800 characters below, or use this section if it fits. Your original material stays unchanged.</p><textarea aria-label="Select text from this source" readOnly value={text} rows={7} onSelect={event=>setSelection(event.currentTarget.value.slice(event.currentTarget.selectionStart,event.currentTarget.selectionEnd))}/><p>{normalizeMaterialText(selection).length} characters selected</p><div><button type="button" disabled={normalizeMaterialText(selection).length<30||normalizeMaterialText(selection).length>1800} onClick={()=>choose(selectStudyPassage(document,pageNumber,selection))}>Use selected passage</button><button type="button" disabled={text.length<30||text.length>1800} onClick={()=>choose(selectStudyPassage(document,pageNumber,text))}>Use this section</button></div></details>
    <div className="mt-5 whitespace-pre-wrap break-words rounded-xl bg-slate-950 p-5 text-sm leading-8 text-slate-200">{index < 0 ? text : <>{text.slice(0,index)}<mark ref={highlight} className="rounded bg-cyan-300/25 px-1 text-cyan-100">{text.slice(index,index+quote.length)}</mark>{text.slice(index+quote.length)}</>}</div>
  </dialog>;
}

function MaterialVersionLabel({version}:{version:{id:string;name:string;edition:string}}){const [notice,setNotice]=useState("");return <div className="mt-3 break-words text-xs text-slate-400"><p>{version.name} · {version.edition}</p><button type="button" className="mt-1 min-h-11 text-cyan-200" aria-label={`Copy source identifier for ${version.name}`} onClick={async()=>{try{await navigator.clipboard.writeText(version.id);setNotice("Source identifier copied.");}catch{setNotice("Copy unavailable. Expand the full identifier to select it.");}}}>Copy source identifier</button><details><summary>Full source identifier</summary><code className="break-all">{version.id}</code></details>{notice&&<p role="status">{notice}</p>}</div>;}
function MaterialResponse({ entry, openSource }: { entry: MaterialEntry; openSource: (source: SourceView) => void }) {
  const [citationIndex,setCitationIndex]=useState(0),citationElements=useRef<(HTMLDetailsElement|null)[]>([]);
  function visitCitation(index:number){const element=citationElements.current[index];if(!element)return;setCitationIndex(index);element.open=true;element.scrollIntoView({block:"center",behavior:"smooth"});element.querySelector("summary")?.focus({preventScroll:true});}
  const markdown = normalizeStudyMath(entry.answer).replace(/\[(S\d+)\]/g,(_,id:string)=>`[${id}](#course-source-${id})`);
  return <div className="space-y-4">
    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{entry.supported ? "ANSWER FROM YOUR MATERIALS" : "MORE SOURCE SUPPORT NEEDED"}</p>
    <h3 className="break-words text-lg font-semibold text-white">{entry.question.startsWith("Lesson: ") ? entry.question.split("\n")[0].slice(8) : entry.question}</h3>
    {entry.question.startsWith("Lesson: ")&&<details className="library-lesson-question"><summary>Question and lesson context</summary><p>{entry.question}</p></details>}
    <div className="min-w-0 break-words text-sm leading-7 text-slate-200"><ReactMarkdown skipHtml remarkPlugins={[remarkGfm,remarkMath]} rehypePlugins={[rehypeKatex]} components={{
      a({href,children}) { const id=/^#course-source-(S\d+)$/.exec(href||"")?.[1]; const citation=entry.citations.find(citation=>citation.sourceId===id); return citation ? <button type="button" onClick={()=>openSource(citation)} className="mx-1 rounded border border-cyan-300/30 px-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-300/10" aria-label={`Open ${citation.sourceId}: ${citation.name}, ${materialLocation(citation)}`}>{children}</button> : <span>{children}</span>; },
      img(){return null;}, p({children}){return <p className="my-3">{children}</p>;}, h1({children}){return <h4 className="mb-2 mt-5 text-lg font-semibold text-white">{children}</h4>;}, h2({children}){return <h4 className="mb-2 mt-5 text-base font-semibold text-white">{children}</h4>;}, h3({children}){return <h4 className="mb-2 mt-4 font-semibold text-white">{children}</h4>;}, ul({children}){return <ul className="my-3 list-disc space-y-2 pl-5">{children}</ul>;}, ol({children}){return <ol className="my-3 list-decimal space-y-2 pl-5">{children}</ol>;}, pre({children}){return <pre className="my-4 overflow-x-auto rounded-xl bg-slate-950 p-4">{children}</pre>;}, blockquote({children}){return <blockquote className="my-4 border-l-2 border-cyan-300/40 pl-4 text-slate-400">{children}</blockquote>;}, table({children}){return <div className="my-4 overflow-x-auto"><table className="w-full border-collapse text-left">{children}</table></div>;}, th({children}){return <th className="border border-white/15 p-2">{children}</th>;}, td({children}){return <td className="border border-white/15 p-2">{children}</td>;},
    }}>{markdown}</ReactMarkdown></div>
    {entry.coverage&&<details className="rounded-xl border border-white/15 p-3"><summary>Evidence coverage and source versions</summary><p className="mt-3 text-sm text-slate-400">Selected pages / sections are shown below. This is excerpt coverage, not proof that every source was fully read.</p>{entry.coverage.map(c=>{const used=[...new Set(entry.citations.filter(q=>q.documentId===c.id).map(q=>q.page))];return <div key={c.id}><p className="mt-2 text-sm">{c.name}: sent {c.pages.length?c.pages.join(", "):"none"} of {c.total}; cited {used.length?used.join(", "):"none"}.{entry.task==="guide"&&c.total>1&&c.pages.length>0&&(!c.pages.some(p=>p>c.total/2)||c.pages.length===1)?" Guide coverage is narrow or concentrated in the opening portion.":""}</p>{entry.task==="guide"&&<details className="my-2 text-sm"><summary>Sections not supplied to this guide · {c.name}</summary><p>{omittedMaterialPages(c.total,c.pages).length?`Not supplied: ${pageRanges(omittedMaterialPages(c.total,c.pages))}.`:"Every page / section supplied at least one excerpt; full text was not necessarily included."}</p><p className="mt-1 text-xs text-slate-400">Numbers refer to PDF positions or note sections and may include pages without readable text.</p></details>}</div>;})}{entry.sourceVersions?.map(v=><MaterialVersionLabel key={v.id} version={v}/>)}{entry.citations.length===1&&<p className="mt-3 text-sm text-amber-200">One cited excerpt supports this answer. Check the original before generalizing.</p>}</details>}
    {!!entry.citations.length && <div className="library-evidence"><p className="text-xs font-semibold text-slate-400">SUPPORTING EXCERPTS</p><nav aria-label="Supporting excerpt navigation" className="material-evidence-nav my-3 flex flex-wrap items-center gap-3"><button type="button" disabled={citationIndex<=0} onClick={()=>visitCitation(citationIndex-1)}>Previous excerpt</button><span>Excerpt {citationIndex+1} of {entry.citations.length}</span><button type="button" disabled={citationIndex>=entry.citations.length-1} onClick={()=>visitCitation(citationIndex+1)}>Next excerpt</button></nav>{entry.citations.map((citation,index)=><details ref={element=>{citationElements.current[index]=element;}} key={citation.sourceId}><summary onClick={()=>setCitationIndex(index)}><span>[{citation.sourceId}]</span> Source passage · {citation.name} · <span className="excerpt-index">{materialLocation(citation)}</span></summary><blockquote>{citation.quote}</blockquote><button type="button" onClick={()=>openSource(citation)} aria-label={`Open ${citation.sourceId}: ${citation.name}, ${materialLocation(citation)}`}>Open source text ↗</button></details>)}<p className="mt-3 text-xs leading-5 text-slate-500">Quotes are checked against the supplied excerpts. Open a source to assess whether it supports the explanation.</p></div>}

  </div>;
}

function PassagePractice({source,openSource}:{source:MaterialSource;openSource:(source:SourceView)=>void}){
 const context=useMemo(()=>materialPracticeContext(source),[source]);
 return <div className="material-passage-practice"><LessonCheckpoint context={context} sessionId={context.lesson.id} kind="material" openSource={openSource}/></div>;
}

function answerFocus(entry: MaterialEntry) {
  return entry.documentIds.length === 1 ? entry.documentIds[0] : "answer";
}

const emptyLibrary: MaterialLibrary = { documents: [], entries: [] };
export default function CourseMaterials() {
  const [pendingImports,setPendingImports]=useState<{document:CourseDocument;file?:File}[]>([]);
  const [failedFiles,setFailedFiles]=useState<{id:string;file:File;reason:string}[]>([]);
  const uploadAbort=useRef<AbortController|null>(null);
  const [retrieval,setRetrieval]=useState<{documents:CourseDocument[];excerpts:MaterialExcerpt[];question:string}|null>(null);
  const [importError,setImportError]=useState("");
  const [reviewLimit,setReviewLimit]=useState(5);
  const [passage,setPassage]=useState<MaterialSource|null>(null),[style,setStyle]=useState<MaterialExplanationStyle>("clear"),[checks,setChecks]=useState<LessonCheck[]>([]),[now,setNow]=useState(0);
  useEffect(()=>{let cancelled=false;function refresh(){if(cancelled)return;try{setChecks(normalizeLessonChecks(JSON.parse(localStorage.getItem(CHECK_KEY)||"[]")));setNow(Date.now());}catch{setChecks([]);}}queueMicrotask(refresh);window.addEventListener("eai-study-progress-change",refresh);window.addEventListener("storage",refresh);window.addEventListener("focus",refresh);const timer=setInterval(refresh,60000);return()=>{cancelled=true;window.removeEventListener("eai-study-progress-change",refresh);window.removeEventListener("storage",refresh);window.removeEventListener("focus",refresh);clearInterval(timer);};},[]);
  const [library,setLibrary] = useState<MaterialLibrary>(emptyLibrary);
  const [ready,setReady] = useState(false);
  const [panel,setPanel] = useState<"materials"|"add"|null>(null);
  const panelOpener = useRef<HTMLButtonElement | null>(null);
  function showPanel(next: "materials" | "add", opener: HTMLButtonElement) {
    panelOpener.current = opener;
    setPanel(next);
  }
  function closePanel() {
    setPanel(null);
    const opener = panelOpener.current;
    requestAnimationFrame(() => {
      const target = opener?.isConnected && !opener.disabled ? opener : document.getElementById("library-materials-trigger");
      target?.focus();
    });
  }
  const [storageAvailable,setStorageAvailable] = useState(true);
  const [lessonContext,setLessonContext] = useState<LessonMaterialHandoff|null>(null);
  const [lessonNotice,setLessonNotice] = useState("");
  const [focus,setFocus] = useState("all");
  const [task,setTask] = useState<MaterialTask>("explain");
  const [question,setQuestion] = useState("");
  const [activeEntryId,setActiveEntryId] = useState("");
  const entry = library.entries.find(item => item.id === activeEntryId);
  const [uploading,setUploading] = useState(false);
  const [uploadStatus,setUploadStatus] = useState("");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  const [showNotes,setShowNotes] = useState(false);
  const [notesName,setNotesName] = useState("");
  const [notes,setNotes] = useState("");
  const [source,setSource] = useState<SourceView|null>(null);
  const abort = useRef<AbortController|null>(null);
  const currentLibrary = useRef(library);
  const savedLibrary=useRef<MaterialLibrary|null>(null);
  useEffect(()=>{currentLibrary.current=library;},[library]);

  useEffect(()=>{
    let cancelled=false;
    loadMaterialLibrary().then(value=>{if(!cancelled){savedLibrary.current=value;currentLibrary.current=value;setLibrary(value);setActiveEntryId(value.entries[0]?.id||"");
      const latest = value.entries[0];
      if (latest) { setFocus(answerFocus(latest)); setTask(latest.task); }
      try{const raw=sessionStorage.getItem(MATERIAL_HANDOFF_KEY);if(raw){sessionStorage.removeItem(MATERIAL_HANDOFF_KEY);const handoff=normalizeLessonMaterialHandoff(JSON.parse(raw));if(handoff){setLessonContext(handoff);setQuestion(handoff.question);setTask(handoff.task);setActiveEntryId("");setFocus(handoff.documentIds.length?"lesson":"choose");if(!handoff.documentIds.length)setLessonNotice("This lesson has no linked materials. Choose a material below before asking.");else if(handoff.documentIds.some(id=>!value.documents.some(d=>d.id===id)))setLessonNotice("Some linked materials are missing from this browser. Add them again or choose another material explicitly.");}else setLessonNotice("The lesson link could not be restored. Your library is unchanged.");}}
      catch{setLessonNotice("The prepared lesson could not be read. You can still ask about your materials.");}
      const requestedReview=new URLSearchParams(window.location.search).get("review");
      if(requestedReview){try{const saved=normalizeLessonChecks(JSON.parse(localStorage.getItem(CHECK_KEY)||"[]")),check=materialReviewSteps(saved,value.documents,Date.now()).find(c=>c.context.lesson.id===requestedReview);if(check){const selected=check.context.sources![0];setLessonContext(null);setLessonNotice("");setPassage(selected);setFocus(selected.documentId);setTask("quiz");setActiveEntryId("");requestAnimationFrame(()=>document.getElementById("selected-study-passage")?.scrollIntoView({block:"start"}));}else setLessonNotice("This passage review is unavailable or no longer needs follow-up in this browser. Choose a source to continue.");}catch{setLessonNotice("The saved passage review could not be read. Your original work is unchanged.");}}
      setReady(true);}}).catch(()=>{if(!cancelled){setReady(true);setStorageAvailable(false);}});
    return ()=>{cancelled=true;abort.current?.abort();uploadAbort.current?.abort();};
  },[]);
  useEffect(()=>{
    if(!ready||!storageAvailable) return;
    if(!savedLibrary.current||savedLibrary.current===library)return;
    const expected=savedLibrary.current;savedLibrary.current=library;
    saveMaterialLibrary(library,expected).catch(()=>setStorageAvailable(false));
  },[library,ready,storageAvailable]);

  async function addDocument(document: CourseDocument) {
    const current=currentLibrary.current;
    if(current.documents.length>=MATERIAL_LIMITS.documents) throw new Error("Your library has five materials. Remove one before adding another.");
    if(current.documents.some(item=>item.id===document.id)) throw new Error("This material is already in your library.");
    const characters=[...current.documents,document].reduce((sum,item)=>sum+item.pages.reduce((sum,page)=>sum+page.text.length,0),0);
    if(characters>MATERIAL_LIMITS.libraryCharacters) throw new Error("This library has reached its text limit. Remove a material or use a shorter selection.");
    const next={...current,documents:[...current.documents,document]};
    await saveMaterialLibrary(next,current);
    savedLibrary.current=next;currentLibrary.current=next;setLibrary(next);setPassage(null);setFocus(document.id);setActiveEntryId("");
  }
  async function updateDocument(updated:CourseDocument){const current=currentLibrary.current,next={...current,documents:current.documents.map(d=>d.id===updated.id?updated:d)};await saveMaterialLibrary(next,current);savedLibrary.current=next;currentLibrary.current=next;setLibrary(next);}
  async function uploadFiles(files: FileList|File[]|null) {
    if(!files?.length || uploading || loading) return;
    if(currentLibrary.current.documents.length+files.length>MATERIAL_LIMITS.documents){setError("Choose fewer files: the library supports five materials at a time.");return;}
    setUploading(true);setError("");
    const failures: string[] = [];
    for (const file of Array.from(files)) {
      const controller=new AbortController();uploadAbort.current=controller;
      try {
        setUploadStatus(`Reading ${file.name}…`);
        const imported=await importCourseFile(file,message=>setUploadStatus(`${file.name}: ${message}`),controller.signal);setPendingImports(previous=>[...previous,{document:imported,file}]);setFailedFiles(previous=>previous.filter(row=>row.file!==file));
      } catch (error) {
        const reason = controller.signal.aborted?"Extraction cancelled. The original file is unchanged.":error instanceof Error ? error.message : "This file could not be read.";
        setFailedFiles(previous=>[...previous.filter(row=>row.file!==file),{id:crypto.randomUUID(),file,reason}]);
        failures.push(`${file.name}: ${reason}`);
      }
    }
    uploadAbort.current=null;
    setError(failures.join(" "));
    setUploading(false);
    setUploadStatus("");
  }
  async function trySample() {
    if(uploading||loading||!ready)return;
    const controller=new AbortController();uploadAbort.current=controller;
    setUploading(true);setError("");setUploadStatus("Opening the sample PDF…");
    try {
      const response=await fetch("/examples/eai-course-sample.pdf",{signal:controller.signal});
      if(!response.ok)throw new Error("The sample could not be opened. Please try again.");
      const file=new File([await response.blob()],"EAI sample course.pdf",{type:"application/pdf"});
      const imported=await importCourseFile(file,setUploadStatus,controller.signal);setPendingImports(previous=>[...previous,{document:imported,file}]);
    }catch(error){setError(error instanceof Error?error.message:"The sample could not be opened.");}
    finally{uploadAbort.current=null;setUploading(false);setUploadStatus("");}
  }
  async function addNotes(event: FormEvent) {
    event.preventDefault();if(!notes.trim()||uploading||loading)return;
    setUploading(true);setError("");
    try{const imported=await importCourseNotes(notesName,notes);setPendingImports(previous=>[...previous,{document:imported}]);setNotes("");setNotesName("");setShowNotes(false);}
    catch(error){setError(error instanceof Error?error.message:"These notes could not be added.");}
    finally{setUploading(false);}
  }
  function removeDocument(id:string) {
    if(loading||uploading)return;
    setLibrary(previous=>removeMaterialDocument(previous,id));
    if(passage?.documentId===id)setPassage(null);if(focus===id||focus==="answer")setFocus("choose");setActiveEntryId("");setSource(null);setError("");
  }
  function openAnswer(answer: MaterialEntry) {
    if (lessonContext && question === lessonContext.question) setQuestion("");
    setLessonContext(null);
    setLessonNotice("");
    setPassage(null);
    setActiveEntryId(answer.id);
    setFocus(answerFocus(answer));
    setTask(answer.task);
    setError("");
    setPanel(null);
  }
  async function ask(event: FormEvent,approved?:MaterialExcerpt[]) {
    event.preventDefault();if(loading||uploading||!ready)return;
    const message=question.trim()||(passage&&task==="explain"?"Explain this selected passage, preserving its qualifications.":"")||(task==="guide"?"Create a study guide from the selected material.":task==="quiz"?"Ask me one practice question from the selected material.":"");
    if(!message)return;
    let documents:CourseDocument[];
    try{documents=focus === "answer"
      ? library.documents.filter(document => entry?.documentIds.includes(document.id))
      : lessonMaterialScope(library.documents,focus,lessonContext);}catch(e){setError(e instanceof Error?e.message:"Choose a material first.");return;}
    const ids=new Set(documents.map(document=>document.id));
    const historyStart = entry ? library.entries.indexOf(entry) : 0;
    const recent=library.entries.slice(historyStart).filter(entry=>entry.documentIds.every(id=>ids.has(id))).slice(0,2);
    const usePriorTopic = question.trim().length > 0 || (task === "quiz" && recent[0]?.task === "quiz");
    let excerpts;
    try{if(passage&&!sourceStillAvailable(passage,library.documents))throw new Error("This passage is no longer available in your library. Choose it again from the source.");excerpts=passage?[passage]:selectMaterialExcerpts(documents,message,task,usePriorTopic ? recent[0]?.question : undefined);}catch(e){setError(e instanceof Error?e.message:"Choose a source passage again.");return;}
    if(approved)excerpts=approved;
    if(!excerpts.length){setError("No matching excerpt was found. This does not establish that your documents lack the information. Try a more specific question or select a passage directly.");return;}
    if(!approved){setRetrieval({documents,excerpts,question:message});return;}
    setRetrieval(null);
    setLoading(true);setError("");const controller=new AbortController();abort.current=controller;
    try{
      let relevantHistory = recent;
      if (storageAvailable) {
        const saved = await loadMaterialLibrary();
        if (controller.signal.aborted) return;
        relevantHistory = recent.filter(entry => saved.entries.some(stored => stored.id === entry.id));
        if (!excerpts.every(excerpt => sourceStillAvailable(excerpt, saved.documents))) {
          currentLibrary.current = saved;
          savedLibrary.current = saved;
          setLibrary(saved);
          setPassage(null);
          setSource(null);
          setFocus("choose");
          setActiveEntryId("");
          setError("Your selected source changed in another tab. Your question is still here. Choose a current source before asking again.");
          return;
        }
      }
      const history=relevantHistory.slice().reverse().flatMap(entry=>[{role:"user",content:entry.question.slice(0,3000)},{role:"assistant",content:entry.answer.slice(0,3000)}]);
      const response=await fetch("/api/study/materials",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.any([controller.signal,AbortSignal.timeout(55000)]),body:JSON.stringify({message,task,style,excerpts,history})});
      const result=await response.json().catch(()=>null);
      if(controller.signal.aborted)throw new DOMException("Cancelled","AbortError");
      if(!response.ok)throw new Error(typeof result?.error==="string"?result.error:"The tutor is temporarily unavailable. Please try again.");
      if(!result||typeof result.answer!=="string"||!Array.isArray(result.citations))throw new Error("The tutor returned an invalid response.");
      const verified=validateMaterialAnswer(result,validateMaterialSources(excerpts));
      const newEntry:MaterialEntry={...verified,id:crypto.randomUUID(),question:message,task,documentIds:[...new Set(excerpts.map(excerpt=>excerpt.documentId))],createdAt:Date.now(),coverage:materialCoverage(documents,excerpts),sourceVersions:documents.filter(d=>excerpts.some(e=>e.documentId===d.id)).map(d=>({id:d.id,name:d.metadata?.originalName||d.name,edition:d.metadata?.edition||"Edition unspecified"}))};
      setLibrary(previous=>({...previous,entries:[newEntry,...previous.entries].slice(0,20)}));setActiveEntryId(newEntry.id);setQuestion("");
    }catch(error){if(!controller.signal.aborted)setError(error instanceof Error?error.message:"The tutor could not complete this request.");}
    finally{if(abort.current===controller)abort.current=null;setLoading(false);}
  }

  const errorNotice = error && <p role="alert" className="mt-5 rounded-xl border border-amber-300/25 bg-amber-300/5 p-4 text-sm leading-7 text-amber-100">{error}</p>;
  const busy=uploading||loading||pendingImports.length>0||!!retrieval;
  const reviews=materialReviewSteps(checks,library.documents,now);
  function choosePassage(selected:MaterialSource){setLessonContext(null);setLessonNotice("");setPassage(selected);setFocus(selected.documentId);setSource(null);setPanel(null);setActiveEntryId("");setError("");requestAnimationFrame(()=>{const selected=document.getElementById("selected-study-passage");selected?.focus({preventScroll:true});selected?.scrollIntoView({block:"start",behavior:"smooth"});});}
  const sourceDocument=library.documents.find(document=>document.id===source?.documentId);
  return <>
    {pendingImports[0]&&!uploading&&<><MaterialImportReview key={pendingImports[0].document.id+pendingImports.length} document={pendingImports[0].document} originalFile={pendingImports[0].file} documents={library.documents} remaining={pendingImports.length} error={importError} onSkip={()=>{setPendingImports(p=>p.slice(1));setImportError("");}} onCommit={async d=>{try{await addDocument(d);setPendingImports(p=>p.slice(1));setImportError("");}catch(e){setImportError(e instanceof Error?e.message:"Material could not be added.");}}}/></>}
    {retrieval&&<MaterialRetrievalReview documents={retrieval.documents} excerpts={retrieval.excerpts} question={retrieval.question} onCancel={()=>setRetrieval(null)} onConfirm={excerpts=>void ask({preventDefault(){}} as FormEvent,excerpts)}/>}
    {lessonContext&&<section className="library-lesson-context" aria-label="Lesson materials context"><div><p className="studio-eyebrow">YOUR LESSON, YOUR SOURCES</p><h2>{lessonContext.title}</h2><p>The question is prepared below. Review the material focus, then select Ask. Only selected excerpts are sent; your full files are not automatically read.</p>{lessonNotice&&<p role="status">{lessonNotice}</p>}</div><button type="button" disabled={busy} onClick={()=>{setLessonContext(null);setLessonNotice("");if(focus==="lesson")setFocus("choose");if(question===lessonContext.question)setQuestion("");}}>Clear lesson context</button><a href="/study#learning-goal">Return to my plan ↗</a></section>}
    {!lessonContext&&lessonNotice&&<p role="status" className="goal-notice">{lessonNotice}</p>}
    <div className="library-focused-shell" onKeyDown={event=>{if(event.key === "Escape" && panel){event.preventDefault();closePanel();}}}>
      <div className="library-toolbar">
        <button type="button" id="library-materials-trigger" disabled={!ready||busy} aria-expanded={panel==="materials"} aria-controls="library-materials-panel" onClick={event=>panel==="materials"?closePanel():showPanel("materials",event.currentTarget)}>Materials · {library.documents.length} <span aria-hidden="true">⌄</span></button>
        {(library.documents.length > 0 || lessonContext || focus==="choose") && <div className="library-focus-select"><label className="min-w-0 text-xs font-medium text-slate-300">Material focus<select aria-label="Material focus" value={focus} onChange={event=>{setFocus(event.target.value);setPassage(null);setActiveEntryId("");}} disabled={busy||!ready} className="mt-2 min-w-0 w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-3 text-sm text-white">{(lessonContext || focus==="choose")&&<option value="choose">Choose materials…</option>}{lessonContext && lessonContext.documentIds.length>0&&<option value="lesson">Linked lesson materials · {lessonContext.documentIds.length}</option>}{focus==="answer"&&entry&&<option value="answer">Sources for this answer · {entry.documentIds.length}</option>}<option value="all">All materials</option>{library.documents.map(document=><option key={document.id} value={document.id}>{document.name}</option>)}</select></label></div>}
        <button type="button" className="library-add-trigger" disabled={!ready||busy} aria-expanded={panel==="add"} aria-controls="library-materials-panel" onClick={event=>panel==="add"?closePanel():showPanel("add",event.currentTarget)}>+ Add materials</button>
      </div>
      {panel&&<>      <aside id="library-materials-panel" aria-label="Manage your materials" className={`library-material-panel library-panel-${panel}`}>
        <div className="library-management">
          <div className="library-panel-heading"><h2 className="text-lg font-semibold text-white">Your materials</h2><span className="text-xs text-slate-500">{library.documents.length} / 5</span><button type="button" disabled={busy} onClick={closePanel}>Close</button></div>
          {errorNotice}
          <div className="library-upload-controls"><p className="mt-2 text-xs leading-6 text-slate-400">PDF, TXT, or Markdown · up to 10 MB per file · PDFs up to 100 pages</p>
          <label className={`mt-4 block rounded-xl border border-dashed border-cyan-300/40 px-4 py-5 text-center text-sm font-semibold text-cyan-200 ${busy||!ready?"opacity-40":"cursor-pointer hover:bg-cyan-300/5"}`}>
            Add course files
            <input aria-label="Add course files" type="file" multiple accept=".pdf,.txt,.md" disabled={busy||!ready} onChange={event=>{void uploadFiles(event.target.files);event.target.value="";}} className="mt-3 block w-full text-xs text-slate-400 file:mr-2 file:rounded-lg file:border-0 file:bg-slate-800 file:px-3 file:py-2 file:text-slate-200" />
          </label>
          {!library.documents.length&&<div className="mt-4 rounded-xl bg-slate-950/50 p-3"><button type="button" disabled={busy||!ready} onClick={()=>void trySample()} className="text-xs font-semibold text-cyan-200 disabled:opacity-40">Try a sample PDF</button><p className="mt-1 text-xs leading-5 text-slate-500">Explore two fictional classroom cases without uploading a file.</p></div>}
          <button type="button" disabled={busy||!ready} onClick={()=>setShowNotes(value=>!value)} className="mt-3 text-xs font-medium text-cyan-300 underline underline-offset-4 disabled:opacity-40">{showNotes?"Close notes form":"Paste notes instead"}</button>
          {showNotes&&<form onSubmit={addNotes} className="mt-4 space-y-3"><label className="block text-xs text-slate-300">Notes title<input aria-label="Notes title" disabled={busy} maxLength={120} value={notesName} onChange={event=>setNotesName(event.target.value)} placeholder="For example: Biology lecture 3" className="mt-2 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white" /></label><label className="block text-xs text-slate-300">Course notes<textarea aria-label="Course notes" disabled={busy} rows={7} maxLength={250000} value={notes} onChange={event=>setNotes(event.target.value)} className="mt-2 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white" /></label><button disabled={busy||!notes.trim()} className="rounded-lg bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-40">Add notes</button></form>}
          {uploading&&<p role="status" className="mt-4 text-xs leading-6 text-cyan-200">{uploadStatus||"Adding your notes…"}</p>}{uploading&&uploadStatus&&<button type="button" onClick={()=>uploadAbort.current?.abort()} className="mt-2 min-h-11 text-sm text-amber-200">Cancel current file</button>}{failedFiles.length>0&&<section aria-label="Files needing retry" className="mt-4"><h3 className="text-sm font-semibold">Files needing retry</h3>{failedFiles.map(row=><div key={row.id} className="my-3 rounded border border-white/15 p-3"><p className="break-words text-sm">{row.file.name}: {row.reason}</p><button type="button" disabled={busy} onClick={()=>void uploadFiles([row.file])} className="mr-3 min-h-11 text-sm text-cyan-200" aria-label={`Retry ${row.file.name}`}>Retry this file</button><button type="button" disabled={uploading} onClick={()=>setFailedFiles(previous=>previous.filter(f=>f.id!==row.id))} className="min-h-11 text-sm">Dismiss failure</button></div>)}</section>}
          </div><div className="library-document-list">{library.documents.map(document=><div key={document.id} aria-current={focus===document.id||undefined} className="rounded-xl border border-white/10 bg-slate-950/50 p-3"><p className="document-heading break-words text-sm font-medium text-slate-200"><DocumentMark format={document.kind==="pdf"?"pdf":/\.md$/i.test(document.metadata?.originalName || document.name)?"md":"note"}/>{document.name}</p><p className="mt-1 text-xs text-slate-500">{document.kind==="pdf"?`${document.pages.length} of ${document.pageCount} pages with readable text`:`${document.pages.length} note ${document.pages.length===1?"section":"sections"}`}</p>{document.metadata?.revisionOf&&<p className="mt-2 text-xs text-cyan-200">Revised source · earlier version remains separate</p>}<MaterialMetadataEditor key={`${document.id}-${document.name}`} document={document} onSave={updateDocument}/>{document.kind==="pdf"&&document.pages.length<document.pageCount&&<p className="mt-2 text-xs leading-5 text-amber-200">Pages without readable text are not searched.</p>}<div className="document-actions mt-3 flex gap-4"><button type="button" onClick={()=>{let page=document.pages[0].number;try{const previous=Number(sessionStorage.getItem(`dai-material-page:${document.id}`));if(document.pages.some(p=>p.number===previous))page=previous;}catch{/* Continue from the first readable page. */}setSource({documentId:document.id,page,quote:""});}} className="text-xs text-cyan-300" aria-label={`Read ${document.name}`}>Read</button><button type="button" disabled={busy} onClick={()=>removeDocument(document.id)} className="text-xs text-slate-400 hover:text-red-200 disabled:opacity-40" aria-label={`Remove ${document.name}`}>Remove</button></div></div>)}</div>
          <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-6 text-slate-500">Extracted text is saved in this browser{accountConfigured ? " and included if you choose account saving" : ""}. Relevant excerpts are sent to the AI provider when you ask a question. Removing a material removes its library answers. Saved practice checks retain their quoted passages in learning history; reviews for unavailable materials are hidden.</p>
          {!storageAvailable&&<p role="status" className="mt-3 text-xs leading-6 text-amber-200">Browser storage is unavailable. Your current materials and answers may not survive a reload.</p>}
        </div>
        {!!library.entries.length&&<div className="library-recent-questions"><h2 className="text-sm font-semibold text-slate-300">Recent questions</h2><div className="mt-3 space-y-2">{library.entries.map(item=><button type="button" key={item.id} disabled={busy} onClick={()=>openAnswer(item)} className={`w-full rounded-lg border px-3 py-2 text-left text-xs leading-5 disabled:opacity-40 ${item.id===activeEntryId?"border-cyan-300/30 bg-cyan-300/5 text-cyan-200":"border-white/5 text-slate-400"}`}>{item.question.slice(0,100)}</button>)}</div></div>}
      </aside></>}
      {!storageAvailable&&<p role="status" className="library-storage-warning">Saving is paused. The original saved library has been preserved. Keep this page open and copy new work before reloading.</p>}
      {passage&&<section id="selected-study-passage" tabIndex={-1} className="selected-study-passage" aria-label="Selected study passage"><div><strong>{passage.name} · {materialLocation(passage)}</strong><button disabled={busy} onClick={()=>{setPassage(null);setActiveEntryId("");}}>Use whole material</button></div><blockquote>{passage.text}</blockquote><button disabled={busy} onClick={()=>setSource({documentId:passage.documentId,page:passage.page,quote:passage.text})}>Open source and choose another passage ↗</button></section>}
      {!passage&&!!library.documents.length&&<p className="library-passage-invitation">For a specific passage, open Materials → Read → Choose a passage.</p>}
      {!!library.documents.length&&<div className="library-mode-bar" role="group" aria-label="Material learning mode">{Object.entries(materialTasks).map(([value,label])=><button key={value} type="button" aria-pressed={task===value} disabled={busy} onClick={()=>setTask(value as MaterialTask)}>{label}</button>)}</div>}
      {!!library.documents.length&&task==="explain"&&<label className="material-explanation-style">Explanation style<select aria-label="Explanation style" value={style} disabled={busy} onChange={event=>setStyle(event.target.value as MaterialExplanationStyle)}>{Object.entries(materialExplanationStyles).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>}
      {passage&&task==="quiz"?<PassagePractice source={passage} openSource={setSource}/>:<>
      <div className="library-reading-area" aria-live="polite">
          {entry ? <MaterialResponse key={entry.id} entry={entry} openSource={setSource}/> :
            library.documents.length ? (
              <p className="library-ready">Review the selected excerpts before you send them to the AI provider.</p>
            ) : (
              <div className="library-empty">
                <div className="library-formats" aria-hidden="true"><DocumentMark format="note"/><DocumentMark format="pdf"/><DocumentMark format="md"/></div>
                <h2>Start with one source</h2>
                <p>Paste notes or add a PDF, TXT or Markdown file. You’ll see the text before you save it.</p>
                <p className="library-empty-note">For scans and images, extract the text first.</p>
                <div className="library-start-actions">
                  <button type="button" disabled={busy||!ready} onClick={event=>showPanel("add",event.currentTarget)}>Add your first material</button>
                  <a href="/study/sample">Try a short sample lesson →</a>
                </div>
              </div>
            )}
      </div>
      <div className="library-composer"><form onSubmit={ask}>
            <label className="block text-xs font-medium text-slate-300">Question about your materials{task!=="explain" && " (optional)"}<textarea aria-label="Question about your materials" disabled={busy} rows={2} maxLength={3000} value={question} onChange={event=>setQuestion(event.target.value)} placeholder={task==="explain"?"How does this chapter explain cellular respiration?":"Add a topic or leave this blank to use the selected excerpts."} className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 text-sm leading-7 text-white" /></label>
            <div className="flex flex-wrap items-center gap-3"><button type="submit" disabled={!ready||busy||focus==="choose"||!library.documents.length||(task==="explain"&&!question.trim()&&!passage)} className="rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-40">{task==="guide"?"Create study guide":task==="quiz"?"Start or continue quiz":"Ask about materials"}</button>{ready&&!busy&&(!library.documents.length||focus==="choose")&&<span className="text-sm text-slate-300">{library.documents.length?"Choose a source above to continue.":"Add a source to ask your question."}</span>}{loading&&<button type="button" onClick={()=>abort.current?.abort()} className="rounded-xl border border-white/20 px-4 py-3 text-sm text-slate-300">Stop request</button>}</div>
          </form>
          {loading&&<p role="status" className="mt-5 text-sm text-cyan-200">Reading the relevant excerpts and checking citation quotes…</p>}
      </div>
      </>}
      {!panel && errorNotice}
      {(library.documents.length>0||reviews.length>0)&&<section id="material-reviews" className="material-review-list" aria-label="Material passage reviews"><h2>Return to what needs practice.</h2><p>Latest saved check per available passage. Missed or helped answers suggest a review after 24 hours; uncertain feedback needs clarification. These are learning prompts, not mastery scores or notifications.</p>{!reviews.length?<p>No passage follow-ups yet. Select a passage and try a practice question.</p>:reviews.slice(0,reviewLimit).map(check=>{const selected=check.context.sources![0],due=check.submittedAt+86400000;return <article key={check.context.lesson.id}><strong>{selected.name} · {materialLocation(selected)}</strong><span>{checkLabel(check)} · {check.result.decision==="uncertain"?"Clarify the feedback":due<=now?"Ready to revisit":`Suggested ${new Date(due).toLocaleDateString()}`}</span><p>{check.result.reasoningGap}</p><button disabled={busy} onClick={()=>{choosePassage(selected);setTask("quiz");}}>Revisit this passage →</button></article>;})}{reviews.length>reviewLimit&&<button disabled={busy} onClick={()=>setReviewLimit(reviews.length)}>Show all {reviews.length} passage reviews</button>}</section>}
      <div className="library-shell-footer"><span>{storageAvailable ? "Browser saving enabled" : "Saving paused"}</span><span>Check AI answers against your sources.</span></div>
    </div>
    {source&&sourceDocument&&<SourceViewer key={`${source.documentId}-${source.page}-${source.quote}`} document={sourceDocument} source={source} close={()=>setSource(null)} choose={choosePassage}/>}
  </>;
}

function DocumentMark({ format }: { format: "pdf" | "md" | "note" }) {
  return <svg data-format={format} viewBox="0 0 30 36" fill="none" stroke="currentColor"
    strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {format === "pdf" ? <>
      <path d="M4 2h14l8 8v24H4zM18 2v8h8M9 15h12M9 19h9"/>
      <path d="M9 29v-5h2v3H9m5-3v5h1l1-1v-3l-1-1zm5 5v-5h3m-3 2h2" strokeWidth="1.2"/>
    </> : format === "md" ? <path d="M1 8h28v20H1zM6 22v-8l4 5 4-5v8m7-8v8m-3-3 3 3 3-3"/> :
      <path d="M5 4h21v30H5zM9 2v5m6-5v5m6-5v5M10 13h11m-11 5h11m-11 5h11m-11 5h8"/>}
  </svg>;
}
