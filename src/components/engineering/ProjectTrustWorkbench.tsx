"use client";

import StageIcon from "./StageIcon";
import { projectEdition } from "@/lib/project-editions";
import { useState, useSyncExternalStore } from "react";
import {releaseProject} from "@/lib/release-intelligence";
import Link from "next/link";
import { showcaseProjects } from "@/lib/main-showcase";
import { projectStories } from "@/lib/signature-experience";
import ledger from "@/data/project-claim-ledger.json";

type TrustProject = {
  id: string;
  architecture: string[];
  alternative: string;
  rationale: string;
  changeSummary: string;
  failureTitle: string;
  failure: string;
  lesson: string;
  tradeoff: string;
  evidence: { claim: string; href: string; label: string }[];
  evidenceKind: string;
  reproduction: { summary: string; href: string; label: string };
  guidedStops: { title: string; body: string; href?: string; label?: string }[];
};

const trustProjects: TrustProject[] = [
  {
    id: "playwright",
    architecture: ["Browser / API request", "Idempotency boundary", "PostgreSQL order + inventory", "Replay returns original result"],
    alternative: "Treat every HTTP retry as a new checkout, or compare only response status.",
    rationale: "The case makes the business operation identity durable, then checks stored order identity and inventory after replay.",
    changeSummary: "The website case is pinned to V5.0.0 and pairs a passing healthy replay with an injected duplicate-replay defect. The dated release observation is separate; its tag does not imply a newer case capture.",
    failureTitle: "A retry created a second order",
    failure: "In the authored injected-fault record, the repeated checkout returned HTTP 201 and a different order identity. The expected replay was HTTP 200 with the original order.",
    lesson: "Assert the durable business outcome—order identity and inventory—not only a successful response.",
    tradeoff: "Idempotency needs an explicit key scope, retention window, and changed-payload rule; a unique key alone does not define the business contract.",
    evidence: [
      { claim: "Healthy replay: first checkout 201, retry 200, same order identity; control passed.", href: "/evidence/order-once.json", label: "Open healthy and fault records" },
      { claim: "Injected duplicate replay: retry returned 201 with a different order identity.", href: "/evidence/order-once.json", label: "Inspect injected failure" },
    ],
    evidenceKind: "Authored offline scenario · recorded local evidence",
    reproduction: { summary: "Node.js 22+, local PostgreSQL binaries, and the pinned V5.0.0 checkout. The case reproduces the named retry with an injected duplicate-order fault; viewing this page does not run it.", href: "/engineering/order-once#reproduction", label: "See requirements and exact commands" },
    guidedStops: [
      { title: "Frame the question", body: "Can the same checkout request be retried without creating another order?" },
      { title: "Check the healthy control", body: "Compare the first response, retry status, order identity, and final inventory.", href: "/engineering/order-once#business-outcomes", label: "Open the healthy control" },
      { title: "Inspect the injected fault", body: "The fault record returns HTTP 201 and a new order on replay; compare it with the expected HTTP 200 and original identity.", href: "/engineering/order-once#business-outcomes", label: "Compare the recorded fault" },
      { title: "Trace the source and limits", body: "The bundled record is an authored offline example describing a local PostgreSQL execution; this page does not rerun it.", href: "/evidence/order-once.json", label: "Open capture and provenance" },
    ],
  },
  {
    id: "healthcare",
    architecture: ["Synthetic claim", "Claims API", "PostgreSQL persistence", "Simulated S3/SQS acknowledgement", "Redelivery or content conflict"],
    alternative: "Assume a successful API response means the queue acknowledgement also succeeded, or overwrite a stored claim when an object key is reused.",
    rationale: "The capture separates storage from acknowledgement and preserves the original claim across redelivery while rejecting changed content.",
    changeSummary: "The current website record is a pinned synthetic local capture. The checked ledger contains no release snapshot, so this describes the case evidence rather than an unverified repository release.",
    failureTitle: "Persistence succeeded; acknowledgement failed",
    failure: "The pinned capture injects acknowledgement loss after storage. Redelivery returns the same claim; changed content under the same object identity returns HTTP 409.",
    lesson: "Persistence and acknowledgement are separate events. Make retries safe and reject identity reuse with changed content.",
    tradeoff: "Redelivery remains normal. The system needs stable message identity and a clear conflict policy, while a local queue simulation cannot establish live AWS behavior.",
    evidence: [
      { claim: "After injected acknowledgement loss, redelivery returns the same claim; one claim remains persisted.", href: "/evidence/claim-redelivery.json", label: "Inspect redelivery observations" },
      { claim: "Changed content under the same object key returns HTTP 409; the original record remains.", href: "/evidence/claim-redelivery.json", label: "Inspect content-conflict observation" },
    ],
    evidenceKind: "Synthetic local capture · PostgreSQL + Moto simulation",
    reproduction: { summary: "Node.js, Python, Moto, and the disposable PostgreSQL lab shared with the Playwright showcase. AWS is simulated; no cloud account or patient data is used.", href: "/engineering/claim-twice#reproduction", label: "See setup, commands, and cleanup notes" },
    guidedStops: [
      { title: "Frame the question", body: "What should happen when storage succeeds but message acknowledgement is lost?" },
      { title: "Follow the redelivery", body: "Verify the next delivery returns the same synthetic claim and preserves one persisted record.", href: "/engineering/claim-twice#delivery", label: "Open the redelivery comparison" },
      { title: "Check changed content", body: "The same object identity with changed content is rejected with HTTP 409.", href: "/evidence/claim-redelivery.json", label: "Inspect the captured 409" },
      { title: "Trace the source and limits", body: "PostgreSQL is local; S3/SQS are simulated with Moto. The data is synthetic and does not demonstrate live AWS or clinical behavior.", href: "/evidence/claim-redelivery.json", label: "Open capture and provenance" },
    ],
  },
  {
    id: "settlement",
    architecture: ["Independent submissions", "Matching and exception review", "Maker / checker gate", "Shared synthetic balances", "Reconciliation and audit"],
    alternative: "Reuse one party’s submitted values as the expected answer, or let a single role both make and approve an instruction.",
    rationale: "Independent terms expose discrepancies; separate review and shared-balance checks make approval and value movement inspectable.",
    changeSummary: "The website evidence remains V4.1.0: 145 deterministic cases and a synthetic 240-trade day. The repository release checked on 2026-12-01 is V4.4.2; that newer release does not upgrade this V4.1 capture.",
    failureTitle: "A duplicate reservation debited inventory twice",
    failure: "A deliberately faulty collateral service debits again on duplicate replay. The assurance framework expects HTTP 200 on replay and records the observed HTTP 201 as a failure.",
    lesson: "A healthy control and a seeded fault answer different questions; neither alone proves broad control effectiveness.",
    tradeoff: "Independent checking adds workflow and review cost. The recorded synthetic service cannot establish external settlement or complete defect detection.",
    evidence: [
      { claim: "V4.1.0 capture: 145 deterministic cases and 240 planned synthetic trades; reconciliation is balanced.", href: "/evidence/settlementlab-v41/summary.json", label: "Open the V4.1 case record" },
      { claim: "Separate V2.6 assurance capture: healthy collateral control and seeded duplicate-debit fault.", href: "/evidence/reuse-v26.json", label: "Inspect the V2.6 control and fault evidence" },
    ],
    evidenceKind: "Recorded tests · owned synthetic local services",
    reproduction: { summary: "Python 3.9+ and the standard library for the application runtime; the case page lists the pinned checkout, test commands, and expected record. No API key or cloud account is required.", href: "/engineering/settlementlab#source", label: "See environment and V4.1 reproduction commands" },
    guidedStops: [
      { title: "Frame the question", body: "How are discrepancies found, approvals separated, and synthetic balances protected before settlement?" },
      { title: "Inspect the V4.1 case", body: "Review the captured deterministic checks and synthetic settlement day. These are historical, version-pinned results.", href: "/engineering/settlementlab", label: "Open the V4.1 case study" },
      { title: "Compare collateral control and fault", body: "The separate V2.6 reusable-assurance capture shows a passing control and a seeded duplicate-debit defect.", href: "/engineering/settlementlab#reuse-v26", label: "Open control and fault details" },
      { title: "Trace the source and limits", body: "The simulator uses synthetic records. It does not establish live settlement or production control effectiveness.", href: "/evidence/settlementlab-v41/summary.json", label: "Open case evidence and scope" },
    ],
  },
  {
    id: "agent-reliability",
    architecture: ["Synthetic incident", "Scoped MCP observations", "AI diagnosis + cited evidence", "Independent evaluator", "Operator approval for action"],
    alternative: "Let the model’s answer stand as proof, or give the investigator direct authority to restart a worker.",
    rationale: "The lab grades diagnosis and evidence support separately and keeps the consequential restart behind a distinct operator approval step.",
    changeSummary: "The V4.2.0 project record adds an evidence workbench plus escalation and handoff comparisons. Its viewer still presents recorded results; the V3 approval harness entered confirmations by script.",
    failureTitle: "A plausible diagnosis can still be unsupported",
    failure: "The recorded lab retains failed trials where diagnosis, evidence support, or recovery did not satisfy the evaluation contract. A model response is not operational approval.",
    lesson: "Check the diagnosis and its citations separately, and keep consequential actions behind an operator gate.",
    tradeoff: "Human approval can slow recovery and does not make the diagnosis correct; the reported scores remain bounded to the lab’s synthetic fixtures and prompts.",
    evidence: [
      { claim: "Across eight synthetic incidents and three runs each, strict grounded passes were 19/24 baseline and 23/24 with recovery guidance.", href: "/evidence/agent-reliability-lab.json", label: "Inspect the evaluation record" },
      { claim: "The evidence index retains failed trials and approval-boundary results; a viewer replay is not a live model run.", href: "/engineering/agent-reliability-lab#evidence", label: "Open failed trials and approval evidence" },
    ],
    evidenceKind: "Lab-authored synthetic evaluation · recorded viewer",
    reproduction: { summary: "This site record does not publish a complete environment manifest or reproduction command. The links point to the tagged V4.2.0 source and release; the viewer replays captured evidence and makes no model calls.", href: "/engineering/agent-reliability-lab#reproduction", label: "Inspect what is and is not reproducible here" },
    guidedStops: [
      { title: "Frame the question", body: "Can the investigator ground a diagnosis in evidence, recover safely, and stop before an unapproved action?" },
      { title: "Compare evaluation arms", body: "Inspect the bounded baseline and recovery results, then review the fixture count and repeated-run scope.", href: "/engineering/agent-reliability-lab#evidence", label: "Open the evaluation evidence" },
      { title: "Inspect a failed trial", body: "Review the model answer, evidence support, and tool trace for a retained failed trial.", href: "https://kilicerdal.github.io/agent-reliability-lab/#failed-trial-invoice-window/recovery/3", label: "Open a recorded failed trial" },
      { title: "Check the action boundary", body: "Restart outcomes are recorded behind a separate operator confirmation; the viewer does not control a live worker.", href: "https://kilicerdal.github.io/agent-reliability-lab/#approval", label: "Inspect approval replay" },
    ],
  },
  {
    id: "quality-lab",
    architecture: ["Generated test proposal", "Independent expectation", "Disagreement made visible", "Human review before acceptance"],
    alternative: "Treat a generated test as correct because it compiles or looks plausible.",
    rationale: "The authored illustration shows how a separate contract can challenge a proposed expectation before a person accepts it.",
    changeSummary: "This website page is an authored synthetic design illustration. It is not a captured run from the public repository and publishes no measured model-quality result.",
    failureTitle: "No captured repository failure is claimed",
    failure: "The page contains a small authored boundary example to explain the design. It is not a record of a Healthcare Quality Lab execution.",
    lesson: "Keep a design illustration distinct from recorded project evidence.",
    tradeoff: "Independent expectations still need review and maintenance; this page does not establish that the approach has been measured in the repository.",
    evidence: [],
    evidenceKind: "Authored design illustration · synthetic values",
    reproduction: { summary: "There is no repository execution to reproduce from this page. The public repository and its own artifacts are linked separately in the release record.", href: "/engineering/private-lab#evidence", label: "Review the illustration’s evidence boundary" },
    guidedStops: [
      { title: "Frame the question", body: "Who checks an AI-generated test’s expected result?" },
      { title: "Follow the design", body: "A separate contract challenges the proposed expectation, then a person reviews the disagreement.", href: "/engineering/private-lab#design", label: "Read the design explanation" },
      { title: "Keep the boundary clear", body: "This is an authored teaching illustration, not a repository capture, measured result, or clinical rule.", href: "/engineering/private-lab#evidence", label: "Read the evidence boundary" },
    ],
  },
  {
    id: "ai-lab",
    architecture: ["Test planning", "Failure investigation", "Model and tool experiments"],
    alternative: "Present exploratory tools as a validated product or benchmark.",
    rationale: "The workspace lets visitors inspect the available engineering tools while keeping the project’s exploratory status visible.",
    changeSummary: "The current public record describes exploratory tools only. It does not claim a captured project case, benchmark, or verified release.",
    failureTitle: "No captured project failure is published",
    failure: "The current record does not include a version-pinned failure capture for this exploratory workspace.",
    lesson: "An interactive tool is not evidence of measured performance; keep the claim at the level the record supports.",
    tradeoff: "Exploratory tools can help frame questions, but without a pinned capture and review they cannot support reliability or performance claims.",
    evidence: [],
    evidenceKind: "Exploratory engineering tools · no benchmark claimed",
    reproduction: { summary: "Explore the current tools directly. No captured project run or benchmark is available to reproduce from this record.", href: "/engineering/lab", label: "Open the Investigation Lab" },
    guidedStops: [
      { title: "Choose a question", body: "The workspace covers test planning, failure investigation, and model or tool exploration." },
      { title: "Try the available tools", body: "Open the Investigation Lab and inspect its present behavior in context.", href: "/engineering/lab", label: "Open the Investigation Lab" },
      { title: "Read the limit", body: "The portfolio does not claim a captured project case, benchmark, or verified release for this exploratory workspace." },
    ],
  },
];

function currentEvidenceProject() {
  const requested = new URLSearchParams(window.location.search).get("evidenceProject");
  return requested && trustProjects.some((project) => project.id === requested) ? requested : "playwright";
}

function subscribeEvidenceProject(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("evidence-project-change", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("evidence-project-change", onChange);
  };
}

const comparableProjects = [releaseProject, ...showcaseProjects];

function snapshot(id: string) {
  return ledger.projects.find((item) => item.id === id);
}

function releaseLabel(id: string) {
    if (id === releaseProject.id) return "Published v16.0.0";
  const item = snapshot(id);
  if (!item) return "No project evidence record";
  const caseVersion = `Case: ${item.caseVersion}`;
  if (!item.releaseObserved) return `${caseVersion} · No release snapshot in the checked website record as of ${item.reviewedOn ?? ledger.reviewedOn}`;
  return `${caseVersion} · Release snapshot checked ${item.reviewedOn ?? ledger.reviewedOn}: ${item.releaseObserved}`;
}

export default function ProjectTrustWorkbench() {
  const selectedId = useSyncExternalStore(subscribeEvidenceProject, currentEvidenceProject, () => "playwright");
  const [view,setView]=useState("Evidence");
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const [compareIds, setCompareIds] = useState<[string, string]>(["playwright", "healthcare"]);
  const selected = trustProjects.find((item) => item.id === selectedId)!;
  const selectedProject = showcaseProjects.find((item) => item.id === selected.id)!;
  const selectedStory = projectStories[selected.id as keyof typeof projectStories];
  const selectedLedger = snapshot(selected.id);
  const pair = compareIds.map((id) => comparableProjects.find((item) => item.id === id)!);
  const activeStop = selected.guidedStops[walkthroughStep];

  function selectProject(id: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("evidenceProject", id);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event("evidence-project-change"));
    setWalkthroughStep(0);
    setShareMessage("");
  }

  async function copyEvidenceLink() {
    const url = new URL(window.location.href);
    url.searchParams.set("evidenceProject", selectedId);
    url.hash = "trust-workbench";
    try {
      await navigator.clipboard.writeText(url.toString());
      setShareMessage("Link copied for this project’s evidence view.");
    } catch {
      setShareMessage(`Copy is unavailable here. Share this link: ${url.toString()}`);
    }
  }

  const [shareMessage, setShareMessage] = useState("");

  function projectSummary(id: string) {
    if (id === releaseProject.id) return "Two-step GitHub Action with an expected test inventory.";
    const authored = trustProjects.find((item) => item.id === id);
    if (authored) return authored.changeSummary;
    return snapshot(id)?.note ?? "Exploratory work; no release or evidence capture is claimed.";
  }

  function evidenceLabel(id: string) {
    if (id === releaseProject.id) return "Recorded synthetic cases and release history";
    const authored = trustProjects.find((item) => item.id === id);
    if (authored) return authored.evidenceKind;
    return id === "quality-lab"
      ? "Public source · separate authored website illustration"
      : "Exploratory · no benchmark or verified release claimed";
  }

  function updateCompare(index: 0 | 1, value: string) {
    setCompareIds((current) => {
      const next: [string, string] = [...current];
      next[index] = value;
      if (next[0] === next[1]) next[1 - index] = showcaseProjects.find((item) => item.id !== value)?.id ?? value;
      return next;
    });
  }

  return (
    <section className="trust-workbench" id="trust-workbench" aria-labelledby="trust-workbench-title">
      <div className="trust-workbench-heading">
        <div>
          <p className="atlas-eyebrow">03 / EVIDENCE / DESIGN / LIMITS</p>
          <h3 id="trust-workbench-title">Follow the work behind each claim.</h3>
          <p>Choose a project to inspect its records, design choices and limits.</p>
        </div>
        <p className="trust-date-note">Release checks reflect the date shown.</p>
      </div>

      <div className="trust-project-picker" role="group" aria-label="Choose a project to inspect">
        <label>Project
          <select value={selectedId} onChange={event=>selectProject(event.target.value)}>
            {trustProjects.map(item=><option key={item.id} value={item.id}>{showcaseProjects.find(p=>p.id===item.id)!.title}</option>)}
          </select>
        </label>
        {trustProjects.map((item) => {
          const project = showcaseProjects.find((candidate) => candidate.id === item.id)!;
          return <button key={item.id} type="button" aria-pressed={selectedId === item.id} onClick={() => selectProject(item.id)}>{project.title}</button>;
        })}
      </div>
      <div className="trust-share-view"><button type="button" onClick={() => void copyEvidenceLink()}>Copy link to this evidence view</button><p role="status" aria-live="polite">{shareMessage}</p></div>

      <article className="trust-project-detail" aria-live="polite" aria-labelledby="trust-project-title">
        <div className="trust-detail-top">
          <div>
            <p className="trust-label"><StageIcon label={selectedProject.title}/>{selected.evidenceKind}</p>
            <h4 id="trust-project-title">{selectedProject.title}</h4>
          </div>
          <p>{releaseLabel(selected.id)}</p>
        </div>
        <div className="ek-tabs" role="group" aria-label="Evidence view">{["Evidence","Architecture","Decisions","Failure"].map(label=><button type="button" key={label} aria-pressed={view===label} onClick={()=>setView(label)}>{label}</button>)}</div>
        <div className="trust-detail-grid">
          <section hidden={view!=="Architecture"} aria-labelledby="trust-architecture-title">
            <h5 id="trust-architecture-title">Architecture at a glance</h5>
            <ol className="trust-flow">{selected.architecture.map((step) => <li key={step}><StageIcon label={step}/>{step}</li>)}</ol>
          </section>
          <section hidden={view!=="Decisions"} aria-labelledby="trust-decision-title">
            <h5 id="trust-decision-title">Decision record</h5>
            <p>{selectedStory?.decision ?? "No project decision is claimed in this evidence record."}</p>
            <h5>Alternative considered</h5>
            <p>{selected.alternative}</p>
            <h5>Why this choice</h5>
            <p>{selected.rationale}</p>
            <h5>Trade-off</h5>
            <p>{selected.tradeoff}</p>
          </section>
          <section hidden={view!=="Evidence"} aria-labelledby="trust-evidence-title">
            <h5 id="trust-evidence-title">Evidence trail · what this supports</h5>
            {selected.evidence.length ? <ul className="trust-evidence-list">{selected.evidence.map((entry) => <li key={entry.claim}><p>{entry.claim}</p><a href={entry.href}>{entry.label}{entry.href.endsWith(".json") && " · JSON"} →</a></li>)}</ul> : <p className="trust-evidence-empty">No recorded case artifact is attached to this project entry. Use the project links below to inspect its current source or tools.</p>}
            {selectedLedger?.sourceCommit && <p className="trust-source-pin">Pinned source commit: <a href={`${selectedLedger.repository}/commit/${selectedLedger.sourceCommit}`} target="_blank" rel="noreferrer"><code>{selectedLedger.sourceCommit.slice(0, 10)}</code> ↗</a></p>}
          </section>
          <section hidden={view!=="Failure"} className="trust-failure" aria-labelledby="trust-failure-title">
            <p className="trust-label">{selected.evidence.length ? "RECORDED FAILURE / CONTROL" : "CURRENT EVIDENCE GAP"}</p>
            <h5 id="trust-failure-title">{selected.failureTitle}</h5>
            <p>{selected.failure}</p>
            <p><strong>Lesson:</strong> {selected.lesson}</p>
            {selected.evidence[0] && <a href={selected.evidence[0].href} download>Download the supporting record · JSON ↓</a>}
            <Link href={selectedProject.href}>Open the project walkthrough →</Link>
          </section>
        </div>
        <details className="ek-drawer"><summary>Record history and release snapshot</summary><div className="trust-change-record">
          <div><p className="trust-label">WHAT CHANGED / RECORD STATUS</p><p>{selected.changeSummary}</p></div>
          <div><p className="trust-label">CASE &amp; RELEASE SNAPSHOT</p><p>{releaseLabel(selected.id)}</p>
            {selectedLedger?.releaseUrl && <a href={selectedLedger.releaseUrl} target="_blank" rel="noreferrer">Open the observed repository release ↗</a>}
            {"repository" in selectedProject && <p><a href={`${selectedProject.repository}/releases`} target="_blank" rel="noreferrer">Browse project release notes ↗</a></p>}
          </div>
        </div>
        </details><p className="trust-limit"><strong>Evidence boundary:</strong> {selectedStory?.limit ?? selectedLedger?.note ?? "This project is exploratory; no benchmark or verified release is claimed."}</p>
        <section className="trust-reproduction" aria-labelledby="trust-reproduction-title">
          <div><p className="trust-label">NEXT STEP</p><h5 id="trust-reproduction-title">{selected.evidence.length ? "Check or rerun the record" : "What can be inspected next"}</h5><p>{selected.reproduction.summary}</p></div>
          <Link href={selected.reproduction.href}>{selected.reproduction.label} →</Link>
        </section>
      </article>

      <details className="trust-comparison">
        <summary>Compare two projects side by side</summary>
        <div className="trust-compare-controls">
          {[0, 1].map((index) => <label key={index}>Project {index + 1}<select value={compareIds[index]} onChange={(event) => updateCompare(index as 0 | 1, event.target.value)}>{comparableProjects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select></label>)}
        </div>
        <div className="trust-compare-grid" role="table" aria-label="Project comparison">
          <div role="row" className="trust-compare-header"><span role="columnheader">Comparison</span>{pair.map((project) => <strong role="columnheader" key={project.id}>{project.title}</strong>)}</div>
          <div role="row"><span role="rowheader">Purpose</span>{pair.map((project) => <span role="cell" key={project.id}>{project.detail}</span>)}</div>
          <div role="row"><span role="rowheader">Evidence status</span>{pair.map((project) => <span role="cell" key={project.id}>{evidenceLabel(project.id)}</span>)}</div>
          <div role="row"><span role="rowheader">Project stage</span>{pair.map(project=><span role="cell" key={project.id}>{projectEdition(project.id)}</span>)}</div>
          <div role="row"><span role="rowheader">Case version</span>{pair.map((project) => <span role="cell" key={project.id}>{project.id === releaseProject.id ? project.version : snapshot(project.id)?.caseVersion ?? "No captured case"}</span>)}</div>
          <div role="row"><span role="rowheader">What to inspect</span>{pair.map((project) => <span role="cell" key={project.id}>{project.id === releaseProject.id ? "Compare the missing tie, assertion and repair." : trustProjects.find((item) => item.id === project.id)?.failureTitle ?? (project.id === "quality-lab" ? "Open the public source; the site image is a design illustration." : "Try the existing engineering tools; they are exploratory.")}</span>)}</div>
          <div role="row"><span role="rowheader">Current record</span>{pair.map((project) => <span role="cell" key={project.id}>{releaseLabel(project.id)}</span>)}</div>
          <div role="row"><span role="rowheader">Change summary</span>{pair.map((project) => <span role="cell" key={project.id}>{projectSummary(project.id)}</span>)}</div>
          <div role="row"><span role="rowheader">Open</span>{pair.map((project) => <span role="cell" key={project.id}><Link href={project.href}>Walkthrough →</Link>{"repository" in project && <> · <a href={project.repository} target="_blank" rel="noreferrer">Source ↗</a></>}</span>)}</div>
        </div>
        <p className="trust-limit">This comparison summarizes the public website record. It does not score overall quality, production readiness, or comparative performance.</p>
      </details>

      <details className="trust-walkthrough">
        <summary>Guided walkthrough · {selectedProject.title}</summary>
        <p>Move through the question, control, fault, and evidence boundary. Each stop points to the relevant recorded page or artifact.</p>
        <div className="trust-walkthrough-steps" role="group" aria-label="Walkthrough steps">
          {selected.guidedStops.map((stop, index) => <button key={stop.title} type="button" aria-pressed={walkthroughStep === index} onClick={() => setWalkthroughStep(index)}><span>{String(index + 1).padStart(2, "0")}</span>{stop.title}</button>)}
        </div>
        <div className="trust-walkthrough-current" aria-live="polite" aria-atomic="true">
          <p className="trust-label">STEP {walkthroughStep + 1} OF {selected.guidedStops.length}</p>
          <h5>{activeStop.title}</h5>
          <p>{activeStop.body}</p>
          {activeStop.href && <Link href={activeStop.href}>{activeStop.label ?? "Open supporting material"}{activeStop.href.endsWith(".json") && " · JSON"} {activeStop.href.startsWith("https://") ? "↗" : "→"}</Link>}
        </div>
        <div className="trust-walkthrough-controls">
          <button type="button" disabled={walkthroughStep === 0} onClick={() => setWalkthroughStep((step) => Math.max(0, step - 1))}>← Previous</button>
          {walkthroughStep < selected.guidedStops.length - 1
            ? <button type="button" onClick={() => setWalkthroughStep((step) => Math.min(selected.guidedStops.length - 1, step + 1))}>Next step →</button>
            : <button type="button" onClick={() => setWalkthroughStep(0)}>Start again ↻</button>}
        </div>
        <p className="trust-label">CAPTURED / SYNTHETIC / RECORDED · NO LIVE EXECUTION IN THIS WORKSPACE</p>
      </details>
      <details className="trust-cold-read">
        <summary>Independent reader review · prepared, not yet conducted</summary>
        <p>The review guide is designed for someone who has not seen the project explanation. No independent review has been completed or claimed.</p>
        <Link href="/engineering/review-guide">Open the cold-read review guide →</Link>
      </details>
    </section>
  );
}
