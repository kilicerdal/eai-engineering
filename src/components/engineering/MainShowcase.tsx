"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import StageIcon from "./StageIcon";
import Link from "next/link";
import claimLedger from "@/data/project-claim-ledger.json";
import { editionDetails, projectEdition } from "@/lib/project-editions";
import { releaseProject } from "@/lib/release-intelligence";
import {
  showcaseProjects, projectGroups, tourSteps, portfolioOwnership, type ProjectGroup,
} from "@/lib/main-showcase";
import "./directory-tour.css";
import "./catalogue.css";

const projects = [releaseProject, ...showcaseProjects];
type Project = (typeof projects)[number];

const subjects: Record<Project["id"], string> = {
  "release-intelligence": "Rebate rounding",
  playwright: "Checkout retries",
  healthcare: "Claim redelivery",
  settlement: "Settlement controls",
  "agent-reliability": "Incident diagnosis",
  "quality-lab": "Independent expectations",
  "ai-lab": "Test planning",
};

function ProjectArt({ id, featured }: { id: Project["id"]; featured?: boolean }) {
  const plate = id === releaseProject.id ? "balance" : id === "agent-reliability" ? "chamber" : id;
  const drawing = id === "quality-lab" || id === "ai-lab";
  return (
    <picture className="project-art">
      <Image src={`/collection/${plate}.${drawing ? "svg" : "webp"}`} unoptimized={drawing} sizes={id === "settlement" ? "(max-width: 1500px) 100vw, 1480px" : "(max-width: 899px) 100vw, (max-width: 1440px) 52vw, 760px"}
        width={960} height={540} alt="" loading={featured?"eager":"lazy"} />
    </picture>
  );
}

function directoryText(project:Project) {
  const {id} = project;
  const { number, stage, evidence } = editionDetails(id);
  const review = claimLedger.projects.find(entry => entry.id === id);
  const version = id === releaseProject.id ? project.version
    : id === "healthcare" ? review?.sourceCommit?.slice(0, 7)
    : review?.evidence ? review.caseVersion : null;
  const detail = id === "quality-lab"
    ? "Compare an AI-generated test with a payment rule written independently. The repository holds the lab’s recorded results."
    : id === "ai-lab"
    ? "Turn requirements into a test plan or investigate a failure in the workspace. These tools have no published benchmark."
    : project.detail;

  return { number, stage, evidence, version, detail };
}

function DirectoryEntry({ project }: { project: Project }) {
  const { id, href, title } = project;
  const { number, stage, evidence, version, detail } = directoryText(project);
  return (
    <article data-project={id} data-featured={id===releaseProject.id||undefined}>
      <ProjectArt id={id} featured={id===releaseProject.id} />
      <div>
        <p className="project-edition">
          <span>{number} / {id===releaseProject.id&&"Flagship · "}{subjects[id]}</span>
          <span>{stage}{version && ` · ${version}`}</span>
        </p>
        <h2><Link href={href}>{title}</Link></h2>
        <p>{detail}</p>
        <div className="main-link-row">
          <Link href={href}>{id === "quality-lab" ? "View design illustration" : "Explore project"} →</Link>
          {"viewer" in project && <a href={project.viewer}>Live evidence viewer ↗</a>}
          <span className="main-link-row directory-source">
            {"repository" in project && <a href={project.repository} target="_blank" rel="noreferrer">Public repository ↗</a>}
            {id !== "quality-lab" && <span>{evidence}</span>}
          </span>
        </div>
      </div>
    </article>
  );
}

function ClaimReview() {
  return (
    <details className="project-claim-review">
      <summary>Case versions, previews &amp; release review</summary>
      <p>{claimLedger.policy}</p>
      {claimLedger.projects.map(project => (
        <article key={project.id}>
          <h3>{showcaseProjects.find(p => p.id === project.id)?.title}</h3>
          <p>Website case · {project.caseVersion}. {project.previewVersion && `Preview · ${project.previewVersion}. `}{project.walkthroughVersion && `Walkthrough · ${project.walkthroughVersion}.`}</p>
          <p>{project.note}</p>
          {project.releaseUrl && <a href={project.releaseUrl} target="_blank" rel="noreferrer">Repository release observed {project.reviewedOn ?? claimLedger.reviewedOn} · {project.releaseObserved} ↗</a>}
          {project.sourceCommit && <p><a href={`${project.repository}/commit/${project.sourceCommit}`} target="_blank" rel="noreferrer">Pinned capture source ↗</a></p>}
        </article>
      ))}
    </details>
  );
}

export function ProjectDirectory() {
  // Fragments survive Back and reload. The server never receives the query.
  const hash = useSyncExternalStore(subscribeHash, () => location.hash, () => "");
  // Keep filtering usable even if the browser temporarily limits history writes.
  const [local, setLocal] = useState<{at:string, params:URLSearchParams}>();
  const query = local && local.at === hash ? local.params : new URLSearchParams(hash.slice(1));
  const group = projectGroups.find(g => g === query.get("category")) ?? "All";
  const search = (query.get("q") ?? "").slice(0,120);
  function filter(category:ProjectGroup, text:string) {
    const params = new URLSearchParams();
    if(category !== "All") params.set("category",category);
    if(text) params.set("q",text);
    try {
      history.replaceState(null,"",location.pathname+location.search+(params.size?"#"+params:""));
    } catch {
      setLocal({at:hash,params});
      return;
    }
    setLocal(undefined);
    window.dispatchEvent(new Event("hashchange"));
  }
  const normalize = (s:string) => s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const words = normalize(search).split(" ");
  const filtered = search.trim() !== "" || group !== "All";
  const items = projects.filter(project => {
    // The quality lab belongs in both its technical and its domain filter.
    if (group !== "All" && group !== project.group && !(group === "Healthcare" && project.id === "quality-lab")) return false;
    const terms = project.id === releaseProject.id
      ? "flagship java junit rebate release evidence playwright github action" : project.question;
    const {detail,version} = directoryText(project);
    const text = normalize([project.title, subjects[project.id], project.group, project.detail, detail,
      projectEdition(project.id), project.version, version, terms,
      "repository" in project && "Public repository", "viewer" in project && "Live evidence viewer",
      project.id==="quality-lab"?"View design illustration":"Explore project"
    ].filter(Boolean).join(" "));
    return words.every(word => text.includes(word));
  });

  return (
    <section className="main-section folio directory" aria-labelledby="directory-title">
      <div className="main-wrap">
        <div className="finder">
          <div>
            <p className="atlas-eyebrow">THE PROJECT DIRECTORY</p>
            <h1 id="directory-title">Explore the projects.</h1>
            <p>Follow a checkout retry, trace a claim or find the missing penny in a rebate.</p>
          </div>
          <div className="project-index">
            <div className="catalogue-line">
              <label className="ri-search" htmlFor="project-search">Search projects</label>
              <p role="status" className="main-small">{items.length} {items.length === 1 ? "project" : "projects"}</p>
            </div>
            <input id="project-search" type="search" maxLength={120} value={search} onChange={event => filter(group,event.target.value)} placeholder="Try rebate, AI or checkout" />
            <div className="main-segments" role="group" aria-label="Project category">
              {projectGroups.map(g => {
                const short = g.split(" ")[0];
                return <button key={g} aria-label={g} aria-pressed={group === g} onClick={() => filter(g,search)}>
                  {short}<span>{g.slice(short.length)}</span>
                </button>;
              })}
            </div>
          </div>
        </div>
        {filtered && <div className="directory-status">
          <button onClick={() => {
            filter("All","");
            document.getElementById("project-search")?.focus();
          }}>{items.length ? "Clear filters" : "Clear search and show all projects"}</button>
        </div>}
        {!items.length&&<p>No projects match these filters. Try “rebate” or “checkout”, or clear the filters to see every project.</p>}
        <div className="main-directory" data-gallery={!filtered||undefined}>
          {items.map(project => <DirectoryEntry key={project.id} project={project} />)}
        </div>
        <p>Would you release the change? Review the Java and JUnit evidence, then <a href="https://kilicerdal.github.io/release-intelligence/#case-review">try the Release Intelligence challenge ↗</a>.</p>
        <ClaimReview />
      </div>
    </section>
  );
}

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

const recruiterProjects = [showcaseProjects[0], showcaseProjects[1], showcaseProjects[2]];
const stopArt: Record<string, string> = {
  overview: "studio", checkout: "playwright", claims: "healthcare",
  settlement: "settlement", review: "desk",
};

function TourPreview() {
  return (
    <details className="tour-quick-review">
      <summary>Preview all three projects</summary>
      <p>Each demo explains a recorded synthetic case. Opening it leaves production systems untouched.</p>
      <div className="tour-review-grid">
        {recruiterProjects.map(project => (
          <article key={project.id}>
            <ProjectArt id={project.id} />
            <h2>{project.title}</h2>
            <p>{project.question}</p>
            <div className="main-link-row">
              <Link href={project.href}>Demo →</Link>
              <a href={project.repository} target="_blank" rel="noreferrer">Source ↗</a>
              <Link href={`${project.href}#evidence`}>Evidence →</Link>
            </div>
          </article>
        ))}
      </div>
    </details>
  );
}

export function GuidedTour() {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => "#overview");
  const step = Math.max(0, tourSteps.findIndex(s => "#" + s.id === hash));
  const title = useRef<HTMLHeadingElement>(null);
  const item = tourSteps[step];
  function go(n: number) {
    if (n === step) return;
    window.history.pushState(null, "", "#" + tourSteps[n].id);
    window.dispatchEvent(new Event("hashchange"));
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.closest("article")?.scrollIntoView({ block: "start" });
    });
  }
  return (
    <section className="main-section folio guided-tour">
      <div className="main-wrap main-tour">
        <p className="atlas-eyebrow">FIVE MINUTES · FIVE STOPS</p>
        <h1>Three projects. Decisions you can inspect.</h1>
        <div className="tour-stops" role="group" aria-label="Tour stops">
          {tourSteps.map((stop, i) => (
            <button key={stop.id} aria-pressed={i === step} onClick={() => go(i)}>
              <span>{String(i + 1).padStart(2, "0")}</span>{" "}<span className="tour-label">{stop.label}</span>
            </button>
          ))}
        </div>
        <article id="tour-current-stop" className="main-replay-panel" aria-labelledby="tour-stop-title">
          <div className="tour-plate" data-stop={item.id} aria-hidden="true">
            <Image alt="" key={item.id} loading="eager" src={'/collection/'+stopArt[item.id]+'.webp'} fill sizes="(max-width: 760px) 94vw, 42vw" />
          </div>
          <div className="main-link-row tour-progress">
            <p className="main-small" role="status">Stop {step + 1} of {tourSteps.length} · {item.time}</p>
            <select value={step} aria-label="Choose a tour stop" onChange={event => go(Number(event.target.value))}>
              {tourSteps.map((stop, i) => <option key={stop.id} value={i}>{stop.label}</option>)}
            </select>
          </div>
          <h2 id="tour-stop-title" ref={title} tabIndex={-1}>{item.title}</h2>
          <div className="tour-text">
            <p>{item.text}</p>
            <div>
              <h3>What to inspect</h3>
              <p>{item.focus}</p>
            </div>
          </div>
          {step > 0 && (
            <div className="main-link-row">
              <Link href={item.href}>{item.link} →</Link>
              {item.evidenceHref && <a href={item.evidenceHref}>{item.evidenceLabel} · JSON →</a>}
            </div>
          )}
          <p className="tour-scope">{item.limit}</p>
          <div className="main-tour-controls">
            <button disabled={step === 0} onClick={() => go(step - 1)}>← Previous</button>
            {step < tourSteps.length - 1
              ? <button onClick={() => go(step + 1)}>Next stop →</button>
              : <button onClick={() => go(0)}>Start again ↻</button>}
          </div>
        </article>
        <TourPreview />
        <nav className="tour-index" aria-label="Further investigations">
          {item.id === "review" && <div className="tour-colophon" aria-hidden="true">
            <StageIcon label="Checkout retry" />
            <StageIcon label="Healthcare claim" />
            <StageIcon label="SettlementLab" />
          </div>}
          <h2>Further investigations</h2>
          <Link href="/engineering/release-intelligence#interview">Release Intelligence · two-minute interview walkthrough <span aria-hidden="true">→</span></Link>
          <Link href="/engineering/release-intelligence#decision">Investigate the missing penny <span aria-hidden="true">→</span></Link>
          <a href="https://kilicerdal.github.io/release-intelligence/#case-review">Try the Java release challenge <span>↗</span></a>
          <Link href="/engineering/agent-reliability-lab#evidence-handoff">Compare the handoff experiment <span aria-hidden="true">→</span></Link>
          <a href="https://kilicerdal.github.io/agent-reliability-lab/#failed-trial-invoice-window/recovery/3">Inspect a failed diagnosis <span>↗</span></a>
        </nav>
        <p className="main-small">{portfolioOwnership.direction} {portfolioOwnership.assistance}</p>
        <p className="main-small">{portfolioOwnership.scope}</p>
        <Link href="/engineering">Explore at your own pace →</Link>
      </div>
    </section>
  );
}
