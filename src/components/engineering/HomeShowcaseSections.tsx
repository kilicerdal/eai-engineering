import { Fragment } from "react";
import ledger from "../../../public/evidence/settlementlab-v41/summary.json";
import { projectEdition } from "@/lib/project-editions";
import Image from "next/image";
import Link from 'next/link';
import { LinkProgress } from '../HomeHeader';
import ProjectScreenshot from '../ProjectScreenshot';
import { projectStories } from '@/lib/signature-experience';
import { fieldNotes, showcaseProjects } from '@/lib/main-showcase';

import { summarizeOrderOnce, type OrderOnceCapture } from "@/lib/engineering-story";
import recorded from "../../../public/evidence/order-once.json";
import claim from "../../../public/evidence/claim-redelivery.json";
import lab from "../../../public/evidence/agent-reliability-lab.json";
import "./selected-work.css";

const { control, faulty } = summarizeOrderOnce(recorded as OrderOnceCapture);
function retryVerdict(sameOrder?: boolean) {
  return sameOrder ? "Original order returned" : "A different order was created.";
}
const { restart, handoff } = lab.evidenceHandoff.arms;
const { baseline, recovery } = lab.evaluation;
const redelivery = claim.stages.find(stage => stage.id === "redelivery")!;
const deliveries = {
  "ack-loss": ["First send", "The claim is stored before the acknowledgement fails."],
  redelivery: ["Retry", "The API finds the original claim. This time the acknowledgement succeeds."],
  "changed-object": ["Edit & retry", "Changed content under the same key causes a conflict. The original amount stays intact."],
} as const;

const { quantity, price_cents } = ledger.oracle_sample.accepted_terms;
const due = quantity * price_cents;
const money = (cents: number) => "$" + (cents / 100).toFixed(2);

const investigations = {
  playwright: {
    symbol: "M6 7h15l-4-4m4 4-4 4M18 17H3l4-4m-4 4 4 4",
    trace: "M0 175H123a78 78 0 1 1 78 78M48 175A153 153 0 0 1 201 22v265M105 79l171 171",
    capture: "Retry log",
    action: "Trace the checkout",
    measure: `Protected retry · HTTP ${control[1].actual.status}`,
    preview: `Injected fault · HTTP ${faulty[1].actual.status}`,
    result: retryVerdict(control[1].actual.sameOrder),
    indexResult: "Control kept one order",
    insight: "The control reused the order. The injected defect created another one.",
    prompt: "Did the retry create another order?",
    question: "Choose a retry path.",
    choices: [control, faulty].map(([first, retry], i) => ({
      label: i ? "Duplicate fault" : "Protected",
      reference: ["First checkout", "Confirmed"],
      outcome: ["On retry", retry.actual.sameOrder ? "Original order" : "Different order"],
      reading: `HTTP ${first.actual.status} → ${retry.actual.status}`,
      explanation: `The capture records sameOrder = ${retry.actual.sameOrder}. It omits the order IDs.`
    }))
  },
  healthcare: {
    symbol: "M3 11h5l2-6 4 13 2-7h5M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20Z",
    trace: "M0 98H98l10-13 13 29 15-74 19 118 11-60h39q8 0 16-8l68-68H400",
    capture: "Claim log",
    measure: "After redelivery",
    action: "Follow the claim",
    preview: `${redelivery.persistedClaims} claim · ${redelivery.storedAmount.toFixed(2)}`,
    result: `2 deliveries · ${redelivery.persistedClaims} claim`,
    insight: "The message arrived again after a lost acknowledgement. The database kept one claim.",
    prompt: "Replay the claim",
    question: "What survives a lost acknowledgement?",
    choices: claim.stages.map(stage => {
      const [label, detail] = deliveries[stage.id as keyof typeof deliveries];
      return {
        label,
        reference: ["Stored amount", stage.storedAmount.toFixed(2)],
        outcome: ["Acknowledgement", stage.acknowledgement === "succeeded" ? "Sent" : stage.apiStatus === 409 ? "Withheld" : "Lost"],
        reading: `HTTP ${stage.apiStatus} · ${stage.persistedClaims} stored`,
        explanation: `${detail} Stored amount ${stage.storedAmount.toFixed(2)}.`
      };
    })
  },
  settlement: {
    symbol: "M12 3v17M4 6h16M8 21h8M5 6l-3 8q3 3 6 0Zm14 0-3 8q3 3 6 0Z",
    trace: "M0 50H400M0 165Q0 50 200 50T400 165M84 50v18m32-18v10m168-10v10m32-10v18M200 10v80m-27-40a27 27 0 1 0 54 0 27 27 0 1 0-54 0",
    capture: "Scorecard",
    measure: "Agreed terms",
    action: "Audit the settlement",
    preview: `${ledger.day.exact_totals.observer} trades verified`,
    indexResult: `${ledger.day.exact_totals.observer} trades verified`,
    result: `${quantity} × ${money(price_cents)}`,
    insight: "The ledger matches the trade. Would it still balance if the buyer paid a cent too much?",
    prompt: "Check both cash entries",
    question: `Trade terms · ${quantity} shares × ${money(price_cents)}`,
    // The matched terms are recorded. The one-cent offset is an illustration.
    choices: [0, 1].map(offset => ({
      label: offset ? "Move 1¢ extra" : "Agreed price",
      reference: ["Agreed", money(due)],
      outcome: [offset ? "Illustration" : "Recorded", money(due + offset)],
      reading: `−${money(due + offset)} / +${money(due + offset)}`,
      explanation: offset
        ? `Illustration · The entries still cancel out, but the buyer owes only ${money(due)}. The transfer fails the trade check.`
        : "Recorded sample · Both entries balance and the transfer matches the agreed price."
    }))
  },
  "agent-reliability": {
    symbol: "M2 12Q12-3 22 12 12 27 2 12ZM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
    trace: "M0 62h70l140 76L300 44l100 20M70 62l57 150 83-74 102 82 88-130M127 212l185 8-12-176M170 138a40 40 0 1 1 80 0 40 40 0 1 1-80 0",
    capture: "V2–V3 report",
    measure: "Citations",
    indexResult: `${restart.supported}/${restart.runs} → ${handoff.supported}/${handoff.runs} with citations`,
    action: "Explore AI Agent Reliability Lab",
    preview: `Strict passes · ${baseline.strict_pass} to ${recovery.strict_pass} of ${recovery.runs}`,
    result: `${restart.supported}/${restart.runs} → ${handoff.supported}/${handoff.runs} supported`,
    insight: "Both approaches found the cause every time. Reusing evidence left fewer answers with supporting citations.",
    prompt: "Compare the citations",
    question: "How many diagnoses had supporting evidence?",
    choices: [restart, handoff].map((arm, i) => ({
      label: i ? "Reuse evidence" : "Start fresh",
      reference: ["Cause identified", `${arm.cause_correct} of ${arm.runs}`],
      outcome: ["Supported", `${arm.supported} of ${arm.runs}`],
      reading: `${arm.supported} of ${arm.runs} supported`,
      explanation: `The investigator identified the cause in ${arm.cause_correct} runs. Answers without supporting evidence · ${arm.runs - arm.supported}.`
    }))
  }
};

type Investigation = keyof typeof investigations;

function ClaimFile() {
  return <svg className="claim-file" viewBox="0 0 148 74" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
    {[4,44].map(y=><g key={y} transform={`translate(5 ${y})`}>
      <path d="M0 0H29L37 8V26H0Z M29 0V8H37" fill="#15312d"/>
      <path d="M7 9H22M7 15H30M7 20H19" opacity=".75"/>
      <circle cx="28" cy="19" r="3" fill="currentColor"/>
    </g>)}
    <path d="M48 17H58Q67 17 67 27V47Q67 57 58 57H48M67 37H92L86 31M92 37L86 43"/>
    <path fill="#234940" d="M97 14H114L120 20H143V60H97ZM97 26H143"/>
    <path d="M110 41L117 48L132 33" stroke="#f6ce8c" strokeWidth="3"/>
  </svg>;
}

function CitationMarks({ arm }: { arm: typeof restart }) {
  return <svg viewBox={`0 0 ${arm.runs * 20} 8`} width="240" aria-hidden="true">
    {Array.from({ length: arm.runs }, (_, index) =>
      <rect key={index} x={index * 20 + 1} y={1} width={15} height={6} stroke="#ace0d3"
        fill={index < arm.supported ? "#ace0d3" : "none"} />)}
  </svg>;
}

// Native radio groups work before hydration and retain each selection across layout changes.
function RecordedCheck({ project }: { project: Investigation }) {
  const {question, choices} = investigations[project];
  return <fieldset className="case-trial">
    <legend>{question}</legend>
    {choices.map(({label,reading,reference,outcome,explanation}, i) => (
      <Fragment key={label}>
        <label>
          <input className="sr-only" type="radio" name={project} defaultChecked={i === 0}
            aria-describedby={`case-${project}-${i}`} />
          {label}
        </label>
        <div id={`case-${project}-${i}`}>
          {project === "playwright" && <b className="retry-verdict">
            {retryVerdict((i ? faulty : control)[1].actual.sameOrder)}
          </b>}
          <span className="case-delta">
            {[reference,outcome].map(([name, value])=><span key={name}>{name}<b>{value}</b></span>)}
          </span>
          <strong>{reading}</strong>
          {project === "agent-reliability" && <CitationMarks arm={i === 0 ? restart : handoff}/>}
          {explanation}
        </div>
      </Fragment>
    ))}
  </fieldset>;
}

const captures: Record<string,string> = {
  playwright: "A retry returns the original order in the control. The injected defect creates another order.",
  healthcare: "The claim table compares delivery status, stored amount and the number of surviving claim records.",
  settlement: "The recorded exercise summarizes scenario coverage, detected mutations and measured branch coverage.",
  "agent-reliability": "This earlier V2–V3 report covers diagnosis and operator approval. The evidence link includes the later handoff comparison."
};

export function StartHere() {
  return (
    <section className="main-section main-welcome" aria-labelledby="welcome-title">
      <div className="main-wrap">
        <p className="atlas-eyebrow">START WITH ONE QUESTION</p>
        <h2 id="welcome-title">What brings you here?</h2>
        <p>Choose a starting point. No account or setup required to explore.</p>
        <div className="main-start-grid">
          <Link href="/engineering"><span>01 / BUILD WITH AI</span><h3>Put an idea to work.</h3><p>Inspect engineering projects, try a tool, or investigate a failure.</p><b>Explore Engineering Studio →</b></Link>
          <Link href="/study"><span>02 / LEARN SOMETHING</span><h3>Follow your curiosity.</h3><p>Read a book, discover something surprising, or ask your AI tutor.</p><b>Enter the Learning Studio →</b></Link>
          <Link href="/study/certifications"><span>03 / PREPARE FOR CERTIFICATION</span><h3>Understand, then practice.</h3><p>AWS, ISTQB, Microsoft &amp; GitHub. Start with one manageable session.</p><b>Choose your path →</b></Link>
        </div>
        <div className="main-tour-invite"><p>Find your own pace, or take a short introduction.</p><Link href="/start">Explore, read or practice →</Link><Link href="/engineering/tour">Take the five-minute project tour →</Link></div>
        <details><summary>Looking for a specific engineering tool?</summary><div className="main-link-row"><Link href="/engineering#tools">Open the tools workspace →</Link><Link href="/engineering/projects">Browse all projects →</Link><Link href="/engineering/change-story">Follow one public change →</Link><Link href="/your-space">Return to saved work →</Link></div></details>
      </div>
    </section>
  );
}

export function FlagshipProjects() {
  return (
    <section id="engineering" className="main-section main-flagships" aria-labelledby="flagship-title">
      <div className="main-wrap">
        <header className="home-professional-intro">
          <p className="atlas-eyebrow">02–05　/　Selected work</p>
          <h2 id="flagship-title">Engineering you can <em>inspect.</em></h2>
          <p>Four investigations, from the first sign of trouble to the recorded result.</p>
          <div>
            <Link href="/engineering/tour">Take the five-minute project tour →</Link>
            <fieldset className="project-layout">
              <legend className="sr-only">Project layout</legend>
              <label>
                <input className="sr-only" type="radio" name="layout" defaultChecked/>
                <svg width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z"/></svg>
                Gallery
              </label>
              <label>
                <input className="sr-only" type="radio" name="layout" id="project-index"/>
                <svg width="16" height="16" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M1 3h14M1 8h14M1 13h14"/></svg>
                Index
              </label>
            </fieldset>
          </div>
        </header>
        <div className="main-project-grid">
          {showcaseProjects.slice(0, 4).map((project) => {
            const id = project.id as Investigation;
            const study = investigations[id];
            const { action, prompt, result, insight, symbol } = study;
            const story = projectStories[id];
            const [number, kind] = projectEdition(id).split(" · ");
            const lead = id === "playwright" || id === "agent-reliability";
            return (
              <article className="main-project" key={id} data-case={id}>
                <Link className="ek-plate" href={project.href} aria-label={`Open ${project.title}`}>
                  <Image src={`/collection/${id === "agent-reliability" ? "chamber" : id}.webp`}
                    alt="" width={1774} height={887} sizes={lead ? "(max-width: 760px) 100vw, 55vw" : "(max-width: 760px) 100vw, 50vw"}/>
                  <svg viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
                    <path fill="none" stroke="currentColor" strokeWidth=".8" vectorEffect="non-scaling-stroke"
                      d={investigations[id].trace} pathLength="1"/>
                  </svg>
                </Link>
                <header className="case-title">
                  <p className="atlas-eyebrow">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d={symbol}/></svg>
                    {number} / {project.title}
                  </p>
                  <h3><Link href={project.href}><span className="gallery-label">{project.question}</span><span className="index-label">{project.title}</span></Link></h3>
                </header>
                <div className="main-project-copy">
                  <div className="project-result">
                    <span className="case-measure">{study.measure}</span>
                    {"indexResult" in study ? <>
                      <strong className="gallery-label">{id==="agent-reliability" ?
                        <span className="citation-pair">
                          <span><small>Fresh</small>{restart.supported}/{restart.runs} <small>supported</small></span>
                          <span><small>Reuse</small>{handoff.supported}/{handoff.runs} <small>supported</small></span>
                        </span> : id==="settlement" ? (
                          <span className="trade-terms">
                            <span><small>Quantity</small>{quantity}</span>
                            <span>×</span>
                            <span><small>Unit price</small>{money(price_cents)}</span>
                          </span>
                        ) : result}</strong>
                      <strong className="index-label">{study.indexResult}</strong>
                    </> : <strong>{result}</strong>}
                    <span>Recorded · Synthetic</span>
                    <p>{insight}</p>
                  </div>
                  {id==="healthcare" && <ClaimFile/>}
                  <div className="ek-card-actions">
                    <Link href={project.href}>{action} →<LinkProgress label={project.title}/></Link>
                    <ProjectScreenshot evidence={`${project.href}#evidence`} src={`/collection/${id}-case.webp`}
                      title={project.title} caption={investigations[id].capture} preview={investigations[id].preview}
                      captionInGallery={id==="healthcare" ? "Delivery outcome" : id==="settlement" ? "Full run · Trades verified" : id==="agent-reliability" ? "Strict passes" : undefined} demonstrates={captures[id]}
                      limitation="This snapshot cannot establish how a live system behaves. The project record explains which inputs were tested." />
                  </div>
                </div>
                <details className="main-project-story" name="selected-investigation">
                  <summary><span className="gallery-label">{prompt}</span><span className="index-label">Evidence<span className="sr-only"> for {project.title}</span></span></summary>
                  <div className="case-record">
                    <RecordedCheck project={id}/>
                    <dl>
                      <dt>Problem</dt><dd>{story.problem}</dd>
                      <dt>Decision</dt><dd>{story.decision}</dd>
                      <dt>Evidence</dt><dd>{story.evidence}</dd>
                      <dt>Limitation</dt><dd>{story.limit}</dd>
                    </dl>
                  </div>
                  <p className="main-small">{kind} · {project.version} · Developed with AI assistance</p>
                  {"reviewedOn" in project && project.reviewedOn && <p className="main-small">Release record reviewed {project.reviewedOn}</p>}
                  <Link className="quiet-evidence-link" href={`${project.href}#evidence`}>Inspect tested result →</Link>
                  <Link className="main-project-scope" href={`${project.href}#ownership`}>Evidence, scope &amp; ownership →</Link>
                </details>
              </article>
            );
          })}
        </div>
        <div className="main-link-row main-footer-links"><Link href="/engineering/projects">Browse the project directory →</Link><Link href="/engineering">Full Studio, walkthroughs &amp; tools →</Link></div>
      </div>
    </section>
  );
}

export function FieldNotes({ full = false }: { full?: boolean }) {
  return (
    <section className="main-section main-notes" aria-labelledby="notes-title">
      <div className="main-wrap">
        <p className="atlas-eyebrow">ENGINEERING FIELD NOTES</p>
        {full ? <h1 id="notes-title">The decisions between the lines.</h1> : <h2 id="notes-title">Different systems. Connected ideas.</h2>}
        <p>Short notes by Erdal Kilic, grounded in the public project cases. Follow the linked evidence to examine each example.</p>
        <div className="main-notes-grid">
          {fieldNotes.map((note, index) => (
            <article id={note.id} key={note.id}>
              <span className="atlas-eyebrow">0{index + 1} / {index === 0 ? 'RETRIES' : index === 1 ? 'INDEPENDENT CHECKS' : 'REVIEW GATES'}</span>
              <h3>{note.title}</h3><p>{note.lead}</p>
              {full ? <><h4>The problem</h4><p>{note.problem}</p><h4>The decision</h4><p>{note.decision}</p><h4>The trade-off</h4><p>{note.tradeoff}</p><Link href={note.href}>{note.link} →</Link></> : <Link href={`/engineering/field-notes#${note.id}`}>Read the note →</Link>}
            </article>
          ))}
        </div>
        {!full && <Link href="/engineering/field-notes">Open all field notes →</Link>}
      </div>
    </section>
  );
}
