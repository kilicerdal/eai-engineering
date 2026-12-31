"use client";
import { projectEdition } from "@/lib/project-editions";
import claimLedger from "@/data/project-claim-ledger.json";
import {useRef, useState, useSyncExternalStore} from "react";
import {releaseProject} from "@/lib/release-intelligence";
import Link from "next/link";
import {showcaseProjects, projectGroups, filterShowcase, tourSteps, portfolioOwnership, type ProjectGroup} from "@/lib/main-showcase";

function ProjectArt({id}:{id:string}) {
 const art = id==="ai-lab" ? "images/engineering/quiet-synthetic-mind-v1"
   : id==="quality-lab" ? "images/engineering/studio-computational-landscape-v1"
   : "collection/"+(id===releaseProject.id?"balance":id==="agent-reliability"?"chamber":id);
 return <picture className="project-art"><img src={`/${art}.webp`} alt="" loading="lazy" /></picture>;
}

export function ProjectDirectory(){const [group,setGroup]=useState<ProjectGroup>("All");const [search,setSearch]=useState("");const entries=group==="All"||group===releaseProject.group?[releaseProject,...filterShowcase(group)]:filterShowcase(group);
 const words = search.trim().toLowerCase().split(/\s+/);
 const items = entries.filter(project=>{
   const terms = project.id===releaseProject.id ? "java junit rebate release evidence playwright github action" : project.question;
   const text=[project.title,project.group,project.detail,projectEdition(project.id),terms].join(" ").toLowerCase();
   return words.every(word=>text.includes(word));
 });
 return <section className="main-section folio directory" aria-labelledby="directory-title">
 <div className="main-wrap">
 <div className="finder">
 <div><p className="atlas-eyebrow">THE PROJECT DIRECTORY</p>
 <h1 id="directory-title">Explore the projects.</h1>
 <p>Trace a failure, inspect the evidence or read the source.</p></div>
 <div><label className="ri-search">Search projects<input type="search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Try rebate, AI or checkout"/></label><div className="main-segments" role="group" aria-label="Project category">{projectGroups.map(g=><button key={g} aria-pressed={group===g} onClick={()=>setGroup(g)}>{g}</button>)}</div></div></div><p role="status" className="main-small">{items.length} {items.length===1?"project":"projects"}</p>{items.length===0&&<button className="ri-clear" onClick={()=>{setSearch("");setGroup("All")}}>Clear search and show all projects</button>}<div className="main-directory">{items.map(p=>{const review=claimLedger.projects.find(item=>item.id===p.id);return <article key={p.id}><ProjectArt id={p.id}/><div><span className="main-small">{p.id===releaseProject.id?"Flagship · ":""}{p.group} · {p.visibility}</span><h2><Link href={p.href}>{p.title}</Link></h2><p className="project-edition">{projectEdition(p.id)}</p><p>{p.detail}</p>{p.version&&<p className="main-small">Case shown: {p.version}{review?.reviewedOn?` · Release checked ${review.reviewedOn}`:""}</p>}<div className="main-link-row"><Link href={p.href}>{p.id==="quality-lab"?"View design illustration":"Explore project"} →</Link>{"repository" in p && <a href={p.repository} target="_blank" rel="noreferrer">Public repository ↗</a>}{"viewer" in p && <a href={p.viewer}>Live evidence viewer ↗</a>}</div></div></article>;})}</div><p>For Java/JUnit release evidence, <a href="https://kilicerdal.github.io/release-intelligence/#case-review" style={{textDecoration:"underline"}}>try the Release Intelligence challenge ↗</a>.</p><p className="main-small">Public repository links and authored design illustrations have different evidence scopes. An illustration is not a captured run of the linked repository.</p><details className="project-claim-review"><summary>Case versions, previews &amp; release review</summary><p>{claimLedger.policy}</p>{claimLedger.projects.map(project=><article key={project.id}><h3>{project.id==="quality-lab"?"Healthcare Quality Lab":project.id==="ai-lab"?"AI Engineering Lab":showcaseProjects.find(p=>p.id===project.id)?.title}</h3><p>Website: {project.caseVersion}. {project.previewVersion?`Preview: ${project.previewVersion}. `:""}{project.walkthroughVersion?`Walkthrough: ${project.walkthroughVersion}.`:""}</p><p>{project.note}</p>{project.releaseUrl&&<a href={project.releaseUrl} target="_blank" rel="noreferrer">Repository release observed {project.reviewedOn ?? claimLedger.reviewedOn}: {project.releaseObserved} ↗</a>}{project.sourceCommit&&<p><a href={`${project.repository}/commit/${project.sourceCommit}`} target="_blank" rel="noreferrer">Pinned capture source ↗</a></p>}</article>)}</details></div></section>}

function subscribeTour(callback:()=>void){window.addEventListener("hashchange",callback);window.addEventListener("popstate",callback);return()=>{window.removeEventListener("hashchange",callback);window.removeEventListener("popstate",callback);};}
const recruiterProjects=[showcaseProjects[0],showcaseProjects[1],showcaseProjects[2]];
export function GuidedTour(){
 const hash=useSyncExternalStore(subscribeTour,()=>window.location.hash,()=>"#overview");
 const step=Math.max(0,tourSteps.findIndex(s=>"#"+s.id===hash));
 const title=useRef<HTMLHeadingElement>(null),item=tourSteps[step];
 function go(n:number){window.history.pushState(null,"","#"+tourSteps[n].id);window.dispatchEvent(new Event("hashchange"));requestAnimationFrame(()=>title.current?.focus());}
 return <section className="main-section folio"><div className="main-wrap main-tour">
  <p className="atlas-eyebrow">FOR RECRUITERS / FIVE MINUTES, AT YOUR PACE</p><h1>Three projects. Decisions you can inspect.</h1>
  <p>What survives a retry? Follow one order, one claim and one settlement through a failure, then check the records each system kept.</p>
  <p><Link href="/engineering/release-intelligence#interview">Release Intelligence · two-minute interview walkthrough →</Link></p>
  <nav className="tour-projects" aria-label="Jump to a flagship project">{[{index:1,label:"Checkout retries"},{index:2,label:"Claim redelivery"},{index:3,label:"Settlement controls"}].map(({index,label})=><button key={index} onClick={()=>go(index)}>{label} →</button>)}</nav>
  <details className="tour-quick-review" open><summary>Start here: demos, source and evidence</summary><p>Three recorded synthetic cases. The demos explain captured results; they do not execute production systems.</p><div className="tour-review-grid">{recruiterProjects.map((project,index)=><article key={project.id}><ProjectArt id={project.id}/><h2>{project.title}</h2><p>{["API and database correctness under checkout retries.","Queue redelivery and claim deduplication.","Independent financial verification and recovery."][index]}</p><div className="main-link-row"><Link href={project.href}>Demo →</Link><a href={project.repository} target="_blank" rel="noreferrer">Source ↗</a><Link href={`${project.href}#evidence`}>Evidence →</Link></div></article>)}</div></details>
  <div className="main-segments" role="group" aria-label="Tour stops">{tourSteps.map((s,i)=><button key={s.id} aria-pressed={i===step} aria-label={`Stop ${i+1}: ${s.title}`} onClick={()=>go(i)}>{i+1}</button>)}</div>
  <article id="tour-current-stop" className="main-replay-panel" aria-labelledby="tour-stop-title"><p className="main-small" role="status">Stop {step+1} of {tourSteps.length} · {item.time} suggested</p>
   <h2 id="tour-stop-title" ref={title} tabIndex={-1}>{item.title}</h2><p>{item.text}</p><h3>What to inspect</h3><p>{item.focus}</p>
   <div className="main-link-row"><Link href={item.href}>{item.link} →</Link>{item.evidenceHref&&<a href={item.evidenceHref}>{item.evidenceLabel} ↗</a>}</div>
   <p className="tour-scope"><strong>Scope:</strong> {item.limit}</p>
   <div className="main-tour-controls"><button disabled={step===0} onClick={()=>go(step-1)}>← Previous</button>{step<tourSteps.length-1?<button onClick={()=>go(step+1)}>Next stop →</button>:<button onClick={()=>go(0)}>Start again ↻</button>}</div>
  </article>
  <nav className="main-link-row" aria-label="Further investigations">
    <Link href="/engineering/agent-reliability-lab#evidence-handoff">Compare the handoff experiment →</Link>
    <a href="https://kilicerdal.github.io/agent-reliability-lab/#failed-trial-invoice-window/recovery/3">Inspect a failed diagnosis ↗</a>
    <a href="https://kilicerdal.github.io/release-intelligence/#case-review">Try the Java release challenge ↗</a>
  </nav>
    <p className="main-small">{portfolioOwnership.direction} {portfolioOwnership.assistance}</p>
  <p className="main-small">{portfolioOwnership.scope}</p><Link href="/engineering">Explore at your own pace →</Link>
 </div></section>;
}
