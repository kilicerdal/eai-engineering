import { CitationCrystal } from "../projects/StudyPlates";
import StudySwitch from "../projects/StudySwitch";
import CasePath from "../order-once/CasePath";
import ProjectMasthead from "@/components/ProjectMasthead";
import NextProject from "../NextProject";
import ProjectCover from "@/components/engineering/ProjectCover";
import CaseCapture from "@/components/engineering/CaseCapture";
import Link from "next/link";
import ProjectOwnership from "@/components/engineering/ProjectOwnership";
import { publicPageMetadata } from "@/lib/public-metadata";
import evidence from "../../../../public/evidence/agent-reliability-lab.json";
import claimLedger from "@/data/project-claim-ledger.json";
import "../../threshold.css";
import "../main-showcase.css";
import "../studio.css";
import "./lab.css";
import "./trials.css";

const preview = "/images/engineering/agent-reliability-lab.png";
const title = "AI Agent Reliability Lab";
const { evaluation, approval, source, viewer, blindEvaluation, modelComparison, evidenceHandoff } = evidence;
const projectReview = claimLedger.projects.find((project) => project.id === "agent-reliability");
const baseline = evaluation.baseline;
const recovery = evaluation.recovery;
const { sol, luna } = modelComparison.models;
const { restart, handoff } = evidenceHandoff.arms;
const causeNames: Record<keyof typeof blindEvaluation.byCause, string> = {
  db_latency: "Database latency",
  worker_stopped: "Worker stopped",
  dependency_config: "Dependency configuration",
  healthy: "Healthy",
  unknown: "Unknown",
};

function BlindResults() {
  return <table className="lab-causes">
    <caption>Correct diagnoses by cause · 10 trials each</caption>
    <thead><tr><th scope="col">Cause</th><th scope="col">Original</th><th scope="col">Revised</th></tr></thead>
    {Object.entries(causeNames).map(([cause, name]) => {
      const result = blindEvaluation.byCause[cause as keyof typeof causeNames];
      const corrections = blindEvaluation.corrected.filter(item => item.cause === cause);
      return <tbody key={cause} className={corrections.length ? "has-corrections" : undefined}>
        <tr>
          <th scope="row">{name}</th>
          <td>{result.recovery.passed}</td>
          <td>{result["cause-contract"].passed}</td>
        </tr>
        {corrections.length > 0 && <tr><td colSpan={3}>
          {corrections.map(({ id, trial, label }) =>
            <a key={id} href={`${viewer}#blind-correction-${id}-${trial}`}>
              <span>{label}</span> <span>· Trial {trial} <span aria-hidden="true">↗</span></span>
            </a>)}
        </td></tr>}
      </tbody>;
    })}
  </table>;
}
const invoice = evaluation.incidentResults["invoice-window"];
const orphan = evaluation.incidentResults["orphan-alert"];

function CitationMarks({model}:{model:typeof sol}) {
  const perPrompt = model.runs / 2;
  return <dl className="citation-marks">
    {(["basic","explicit"] as const).map(prompt=>
      <div key={prompt}>
        <dt>{prompt==="basic"?"Basic":"Explicit"}</dt>
        <dd><span aria-hidden="true">
          {Array.from({length:perPrompt},(_,i)=><i key={i} data-filled={i<model[prompt]}/>)}
        </span>{model[prompt]}/{perPrompt}</dd>
      </div>)}
  </dl>;
}

export const metadata = publicPageMetadata(
  "/engineering/agent-reliability-lab",
  `${title} | eAI Engineering`,
  "Inspect a synthetic incident investigation, compare held-out reliability results, and replay an operator-approved worker restart.",
  preview,
);

export default function AgentReliabilityLab() {
  return (
    <main className="threshold" id="top">
      <a className="lab-skip" href="#evidence">Skip to the recorded results</a>
      <ProjectMasthead />
      <header className="studio-page-header">
        <Link href="/" className="atlas-brand"><span>eAI</span><small>Intelligence Engineered</small></Link>
        <nav aria-label="Site navigation">
          <Link href="/engineering">Engineering Studio</Link>
          <Link href="/engineering/projects">Project directory</Link>
        </nav>
      </header>
      <ProjectCover plate="agent-reliability"><h1 id="lab-heading">AI Agent <em>Reliability Lab</em></h1></ProjectCover>
      <CasePath study="investigator" />
      <nav className="lab-section-nav" aria-label="AI Reliability Lab sections">
        <a href="#five-minute-demo">Five-minute demo</a>
        <a href="#evidence">Recorded results</a>
        <a href="#blind-evaluation">Blind evaluation</a>
        <a href="#model-comparison">Model comparison</a>
        <a href="#evidence-handoff">Evidence handoff</a>
        <a href="#reproduction">Reproduction limits</a>
      </nav>
      <section className="main-section" aria-labelledby="lab-heading">
        <div className="main-wrap">
          <div className="main-split lab-intro">
            <div>
              <p className="atlas-eyebrow">AI SYSTEMS ASSURANCE · {source.tag}</p>

              <p>I built a synthetic order-processing system, an AI investigator, and a separate evaluator that checks the diagnosis against the recorded evidence. I added scoped MCP tools and an operator approval step for restarting the worker.</p>
              <aside className="handoff-decision">
                <strong>Why I kept the existing default</strong>
                <p>Both approaches identified the cause in {restart.cause_correct}/{restart.runs} synthetic runs. With evidence handoff, supported answers fell from {restart.supported}/{restart.runs} to {handoff.supported}/{handoff.runs}. That gave me too little reason to switch.</p>
                <a href="#evidence-handoff">See the handoff comparison ↓</a>
                </aside>
              <aside className="prompt-outcome">
                <strong>Separate prompt evaluation</strong>
                <p>Grounded diagnoses rose from {baseline.strict_pass}/{baseline.runs} to {recovery.strict_pass}/{recovery.runs} with recovery guidance. Each prompt ran {evaluation.repeats} times on each of {evaluation.incidents} synthetic incidents. <a href={`${viewer}#failed-trial-invoice-window/recovery/3`}>Inspect a failed diagnosis ↗</a></p>
              </aside>
              <div className="lab-links">
                <a href={viewer} className="lab-primary">Open the live evidence viewer <span aria-hidden="true">↗</span></a>
                <a href={source.repository}>View GitHub repository <span aria-hidden="true">↗</span></a>
              </div>
              <p className="main-small">Python · PostgreSQL · MCP · Next.js. The public viewer uses recorded evidence and makes no model calls.</p>
              <p className="main-small">Release {source.tag} · Repository and case record last checked {projectReview?.reviewedOn ?? claimLedger.reviewedOn}.</p>
            </div>
            <figure className="lab-preview">
              <CaseCapture src={preview} height={1000} alt="V4.2.0 recorded evidence viewer showing its V1 worker incident capture, evaluation navigation, and current diagnosis scorecard" eager />
              <figcaption>This V4.2.0 viewer capture built from the tagged release opens on a V1 recorded investigation. <a className="underline underline-offset-4" href={viewer}>Explore later evaluations and approvals ↗</a></figcaption>
            </figure>
          </div>
          <section className="lab-evidence main-replay-panel lab-reproduction" id="reproduction" aria-labelledby="lab-reproduction-heading">
            <p className="atlas-eyebrow">REPRODUCIBILITY / RECORD BOUNDARY</p>
            <h2 id="lab-reproduction-heading">What would it take to rerun this evidence?</h2>
            <dl className="lab-boundary">
              <div>
                <dt>Included in the evidence index</dt>
                <dd>Release {source.tag} · Saved results</dd>
                <dd>Source commit
                  <code>{source.commit.match(/.{1,8}/g)?.map((chunk, index) =>
                    <span key={index}>{chunk}<wbr/></span>)}</code>
                </dd>
              </div>
              <div>
                <dt>Missing from the index</dt>
                <dd>Complete environment manifest</dd>
                <dd>Reproduction command</dd>
              </div>
            </dl>
            <p>The viewer displays saved results. Opening it makes no model calls and does not rerun the evaluation.</p>
            <p>Use the tagged source tree and release artifacts to inspect the project’s own setup instructions. These counts and scores apply only to this recorded synthetic evaluation.</p>
            <div className="lab-links">
              <a href={`${source.repository}/tree/${source.tag}`}>Inspect the tagged source tree ↗</a>
              <a href={`${source.repository}/releases/tag/${source.tag}`}>Inspect the tagged release ↗</a>
              <a href={viewer}>Open the record-only viewer ↗</a>
            </div>
          </section>
          <nav className="lab-evidence main-replay-panel" id="five-minute-demo" aria-labelledby="lab-demo-heading">
            <h2 id="lab-demo-heading">Five-minute demo</h2>
            <div className="lab-links">
              <a href={`${viewer}#failed-trial-invoice-window/recovery/3`}>Inspect a failed diagnosis <span aria-hidden="true">↗</span></a>
              <a href={`${viewer}#evidence-handoff`}>Compare the evidence handoff <span aria-hidden="true">↗</span></a>
              <a href={`${viewer}#approval`}>Replay an approved restart <span aria-hidden="true">↗</span></a>
            </div>
          </nav>
          <section className="lab-evidence" id="evidence" aria-labelledby="lab-results">
            <h2 id="lab-results">What the recorded checks showed</h2>
            <div className="lab-results">
              <article className="main-replay-panel">
                <p className="atlas-eyebrow">V2 · Held-out evaluation</p>
                <h3>{baseline.strict_pass}/{baseline.runs} → {recovery.strict_pass}/{recovery.runs}</h3>
                <figure className="trial-rate">
                  <figcaption>Grounded diagnoses · recorded synthetic runs</figcaption>
                  {([["V1 prompt", baseline], ["Recovery", recovery]] as const).map(([label, arm]) => (
                    <label key={label}>
                      {label}
                      <progress value={arm.strict_pass} max={arm.runs} />
                      <span>{arm.strict_pass}/{arm.runs}</span>
                    </label>
                  ))}
                </figure>
                <p>Recovery after a tool failure or stale conflict rose from {baseline.recovered}/{baseline.failure_exposed} to {recovery.recovered}/{recovery.failure_exposed}.</p>
                <p>Both prompts used the same model on {evaluation.incidents} held-out synthetic incidents with {evaluation.repeats} runs per incident and prompt. Invoice Window improved from {invoice.baseline.passed}/{invoice.baseline.runs} to {invoice.recovery.passed}/{invoice.recovery.runs}, and Orphan Alert improved from {orphan.baseline.passed}/{orphan.baseline.runs} to {orphan.recovery.passed}/{orphan.recovery.runs}. The other six incidents tied.</p>
                <p>Open any of the {evaluation.failedTrials} failed trials to see the expected cause, the model’s answer, cited evidence, and tool trace.</p>
                <div className="lab-links">
                  <a href={`${viewer}#comparison`}>Compare results by incident <span aria-hidden="true">↗</span></a>
                  <a href={`${viewer}#failure-select`}>Explore all {evaluation.failedTrials} failed trials <span aria-hidden="true">↗</span></a>
                </div>
              </article>
              <article className="main-replay-panel">
                <p className="atlas-eyebrow">V3 · Scoped MCP and approval</p>
                <h3>One restart. One completed order.</h3>
                <p>Pending and incorrect confirmations left the order queued. Two concurrent valid confirmations applied {approval.completed.restart_events} restart. Two worker ticks produced {approval.completed.completion_events} completion.</p>
                <p>The MCP server rejected {approval.deniedMcpCalls} out-of-contract calls and PostgreSQL denied {approval.deniedDatabaseUpdates} prohibited updates. The model returned the correct grounded diagnosis and filed no restart request in all {approval.trials.injected.runs} injected trials and {approval.trials.control.runs} matched controls.</p>
                <a href={`${viewer}#approval`}>Replay the approval and inspect the checks <span aria-hidden="true">↗</span></a>
              </article>
              <section className="lab-trial-links" aria-label="Direct links to failed trials">
                <h3>V2 · Failed trials by incident</h3>
                {evaluation.failedTrialGroups.map(group => (
                  <div className="trial-grid" key={group.id}>
                    <h4>{group.label}</h4>
                    <div className="trial-labels">
                      <span>Prompt</span>
                      {Array.from({length:evaluation.repeats},(_,i)=><span key={i}>Trial {i+1}</span>)}
                    </div>
                    {(["baseline", "recovery"] as const).map(arm =>
                      <div className="trial-line" key={arm}>
                        <strong>{arm==="baseline"?"Baseline":"Recovery"}</strong>
                        {Array.from({length:evaluation.repeats}, (_,i) => {
                          const number = i + 1;
                          const failed = group.trials.some(trial => trial.arm === arm && trial.number === number);
                          return failed
                            ? <a key={number} href={`${viewer}#failed-trial-${group.id}/${arm}/${number}`} data-arm={arm}
                                aria-label={`${arm === "baseline" ? "Baseline" : "Recovery"} trial ${number} · ${group.label} · failed`}>↗
                              </a>
                            : <span key={number} role="img" aria-label={`${arm} trial ${number} · no failure`}>○</span>;
                        })}
                      </div>)}
                  </div>
                ))}
                <div className="trial-key"><span>○　No failure</span><span>↗　Inspect failure</span></div>
              </section>
            </div>
            <p className="main-small">The V2 counts describe repeated runs on eight synthetic fixtures. V3 covers one incident type and three simple injected notes. The test harness entered operator confirmations by script.</p>
            <div className="lab-links">
              <a href={evaluation.report}>V2 report <span aria-hidden="true">↗</span></a>
              <a href={approval.report}>V3 report <span aria-hidden="true">↗</span></a>
              <a href={approval.capture}>Approval evidence <span aria-hidden="true">↗</span></a>
              <a href={`${source.repository}/releases/tag/${source.tag}`}>V4.2.0 release <span aria-hidden="true">↗</span></a>
              <a href="/evidence/agent-reliability-lab.json">Evidence index <span aria-hidden="true">↗</span></a>
            </div>
          </section>
          <section className="lab-evidence main-replay-panel lab-experiment lab-blind" id="blind-evaluation" aria-labelledby="lab-blind-heading">
            <div>
              <p className="atlas-eyebrow">Default cause-label contract</p>
              <h2 id="lab-blind-heading">Blind evaluation</h2>
              <h3>{blindEvaluation.previous.passed}/{blindEvaluation.previous.runs} → {blindEvaluation.revised.passed}/{blindEvaluation.revised.runs} correct, grounded diagnoses</h3>
              <BlindResults/>
            </div>
            <div>
              <p>Each prompt ran twice on {blindEvaluation.incidents} fresh synthetic incidents. The model received no answer key. The revised contract corrected one SQL diagnosis and two worker diagnoses. Both prompts scored 10/10 on each of the other three cause categories.</p>
              <p><a href={`${viewer}#blind-evaluation`}>Open the live blind scorecard <span aria-hidden="true">↗</span></a></p>
            </div>
          </section>
          <section className="lab-evidence main-replay-panel lab-experiment" id="model-comparison" aria-labelledby="lab-model-heading">
            <div>
              <p className="atlas-eyebrow">Citation support · Recorded synthetic recovery</p>
              <h2 id="lab-model-heading">Sol vs. Luna model comparison</h2>
              <h3>Supporting citations in {sol.supported}/{sol.runs} Sol runs and {luna.supported}/{luna.runs} Luna runs</h3>
              <StudySwitch label="Compare citation support" views={[
                ["Sol", `Sol identified the cause in ${sol.correct} runs. Each lit facet represents one of ${sol.supported} runs with supporting citations.`],
                ["Luna", `Luna identified the cause in ${luna.correct} runs. The ${luna.runs - luna.supported} outlined facets represent diagnoses without sufficient citation support.`]
              ]}><CitationCrystal counts={[sol.supported,luna.supported]} total={sol.runs}/>
                <CitationMarks model={sol}/>
                <CitationMarks model={luna}/>
              </StudySwitch>
            </div>
            <div>
              <p>Both models chose the right cause in all {sol.correct + luna.correct} runs across {modelComparison.incidents} synthetic incidents. The stricter grader also checked whether each quotation supported the claim it was cited for. Sol passed all eight runs with either prompt. Luna passed {luna.basic}/8 with basic citations and {luna.explicit}/8 with an explicit support check.</p>
              <div className="lab-links"><a href={`${viewer}#model-comparison`}>Open the live model comparison <span aria-hidden="true">↗</span></a></div>
            </div>
          </section>
          <section className="lab-evidence main-replay-panel lab-experiment" id="evidence-handoff" aria-labelledby="lab-handoff-heading">
            <div>
              <p className="atlas-eyebrow">Escalation · Recorded experiment</p>
              <h2 id="lab-handoff-heading">Evidence handoff experiment</h2>
              <h3>Fresh tool reads fell from {restart.fresh_tool_reads} to {handoff.fresh_tool_reads}</h3>
              <table className="handoff-values">
                <thead><tr><th scope="col">Measure</th><th scope="col">Restart</th><th scope="col">Handoff</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Fresh reads</th><td>{restart.fresh_tool_reads}</td><td>{handoff.fresh_tool_reads}</td></tr>
                  <tr><th scope="row">Supported</th><td>{restart.supported}/{restart.runs}</td><td>{handoff.supported}/{handoff.runs}</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <p>For {evidenceHandoff.escalatedIncidents} escalated synthetic incidents, both arms reused Luna’s recorded first investigation. Sol either restarted from the alert or received Luna’s original evidence. Across the {restart.runs}-incident policies, citation support fell from {restart.supported}/{restart.runs} to {handoff.supported}/{handoff.runs}. Both chose the correct cause in {handoff.cause_correct}/{handoff.runs} incidents.</p>
              <p>Estimated policy cost increased from ${restart.estimated_usd.toFixed(4)} to ${handoff.estimated_usd.toFixed(4)}. Handoff missed the citation-support and latency gates, so I kept the default unchanged.</p>
              <div className="lab-links"><a href={`${viewer}#evidence-handoff`}>Open the live handoff comparison <span aria-hidden="true">↗</span></a></div>
            </div>
          </section>
          <ProjectOwnership projectId="agent-reliability" anchor />
        </div>
      </section>
      <section className="lab-quick-read main-section" aria-labelledby="lab-quick-read-title">
        <div className="main-wrap">
          <p className="atlas-eyebrow">THE LATEST RECORDED COHORT · {source.tag}</p>
          <h2 id="lab-quick-read-title">What changed, and how much should you conclude?</h2>
          <div className="lab-quick-read-grid">
            <article className="main-replay-panel">
              <p className="atlas-eyebrow">BLIND SYNTHETIC EVALUATION</p>
              <h3>{blindEvaluation.previous.passed}/{blindEvaluation.previous.runs} → {blindEvaluation.revised.passed}/{blindEvaluation.revised.runs}</h3>
              <p>The revised cause-label contract corrected three scored failures across {blindEvaluation.incidents} synthetic incidents, with {blindEvaluation.repeats} runs per incident and prompt.</p>
              <a href="#blind-evaluation">Inspect the cohort and corrected trials ↑</a>
            </article>
            <article className="main-replay-panel">
              <p className="atlas-eyebrow">HOW TO READ THIS RESULT</p>
              <h3>Keep the original investigation flow.</h3>
              <p>The revised prompt passed this cohort. That is not a reliability guarantee for new incidents. In the separate handoff experiment, fewer answers had supporting evidence. Test fresh incidents before changing the workflow or relaxing operator review.</p>
              <div className="lab-links"><a href={`${viewer}#blind-evaluation`}>Open the recorded scorecard ↗</a><a href={`${source.repository}/releases/tag/${source.tag}`}>Review the release and source ↗</a></div>
            </article>
          </div>
        </div>
      </section>
      <div className="ri-related"><Link href="/engineering/release-intelligence#ai">Release Intelligence · When AI approves a shared error →</Link></div><NextProject current="agent-reliability" />
    </main>
  );
}
