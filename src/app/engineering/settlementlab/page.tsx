import CaseReport, {CaseCheck, CaseFigure} from "@/components/engineering/CaseReport";
import { SettlementBridge } from "../projects/StudyPlates";
import StudySwitch from "../projects/StudySwitch";
import CasePath from "../order-once/CasePath";
import ProjectMasthead from "@/components/ProjectMasthead";
import NextProject from "../NextProject";
import ProjectCover from "@/components/engineering/ProjectCover";
import EvidenceReceipt from "@/components/EvidenceReceipt";
import ProjectOwnership from "@/components/engineering/ProjectOwnership";
import "../main-showcase.css";
import type { Metadata } from "next";
import Link from "next/link";
import CaseCapture from "@/components/engineering/CaseCapture";
import showcaseV30 from "../../../../public/evidence/showcase-v30.json";
import reuseV26 from "../../../../public/evidence/reuse-v26.json";
import qualityV25 from "../../../../public/evidence/quality-v25.json";
import calendarV24 from "../../../../public/evidence/calendar-v24.json";
import frameworkV23 from "../../../../public/evidence/framework-v23.json";
import ledgerV22 from "../../../../public/evidence/shared-ledger-v22.json";
import matchingV21 from "../../../../public/evidence/matching-v21-ai.json";
import localAI from "../../../../public/evidence/local-ai-allocation.json";
import SettlementJourney from "@/components/engineering/SettlementJourney";
import "../order-once/story.css";
import "./settlement.css";
import "./movements.css";

import assessment from "../../../../public/evidence/settlementlab-v41/scorecard/ai/evaluation.json";
import release from "../../../../public/evidence/settlementlab-v41/summary.json";

const repository = "https://github.com/kilicerdal/settlementlab";
const source = `${repository}/blob/v4.1.0`;
const evidence = "/evidence/settlementlab-v41";
const recordedDate = "November 18, 2026";
export const metadata: Metadata = {
  twitter: {card:"summary_large_image",title:'SettlementLab — Independent financial assurance',description:"Recorded synthetic engineering evidence and source you can inspect.",images:["/social/settlement-card"]},
  title: "SettlementLab V4.1 | Independent financial assurance | eAI Engineering",
  description: "Inspect a Python financial assurance framework: independent cash and securities verification, durable workers, crash recovery, 240 synthetic trades, and reproducible evidence.",
  alternates: { canonical: "https://www.eai.engineering/engineering/settlementlab" },
  openGraph: {
    title: "SettlementLab V4.1 — Every trade. Accounted for.",
    description: "Independent financial verification. Durable recovery. Evidence you can reproduce.",
    url: "https://www.eai.engineering/engineering/settlementlab",
    images: [{ url: "/social/settlement-card", alt: "SettlementLab engineering project preview" }],
  },
};
const workerRuns = release.load.map(({performance}) => performance);
function WorkerMeasurements() {
  return <div role="region" aria-label="Worker measurements">
    <table className="worker-runs">
      <caption>Observed local throughput, including worker startup and shutdown</caption>
      <thead><tr>
        <th scope="col">Run</th>
        {workerRuns.map(run => <th scope="col" key={run.workers_requested}>
          {run.workers_requested} {run.workers_requested===1 ? "worker" : "workers"}
        </th>)}
      </tr></thead>
      <tbody>
        <tr><th scope="row">Workers with claims</th>
          {workerRuns.map(run => <td key={run.workers_requested}>
            <span className="worker-marks" aria-hidden="true">
              {Array.from({length:run.workers_requested},(_,i)=><i key={i} data-claimed={i<run.workers_with_claims}/>)}
            </span>
            {run.workers_with_claims} of {run.workers_requested}
          </td>)}
        </tr>
        <tr><th scope="row">Settlements</th>
          {workerRuns.map(run=><td key={run.workers_requested}>{run.completed}</td>)}
        </tr>
        <tr><th scope="row">Elapsed</th>
          {workerRuns.map(run=><td key={run.workers_requested}>{run.elapsed_seconds.toFixed(3)} s</td>)}
        </tr>
        <tr><th scope="row">Settlements per second</th>
          {workerRuns.map(run=><td key={run.workers_requested}>{run.settlements_per_second.toFixed(2)}</td>)}
        </tr>
        <tr><th scope="row">Attempt p95</th>
          {workerRuns.map(run=><td key={run.workers_requested}>{(run.attempt_seconds.p95*1000).toFixed(2)} ms</td>)}
        </tr>
      </tbody>
    </table>
  </div>;
}

function Reservation() {
  return <figure className="reservation">
    <figcaption>100 units · One reservation</figcaption>
    <div><span>90 available</span><span>10 reserved</span></div>
    <div className="unit-strip" aria-hidden="true"><span/></div>
    <div className="return-to-block">Same key on replay
      <svg aria-hidden="true" width="64" height="36" viewBox="0 0 64 36" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M0 30H40Q54 30 54 16V4M46 12L54 4L62 12"/>
      </svg>
    </div>
  </figure>;
}

const fixtureLabels: Record<string, string> = {
  "fabricated-citation": "Fabricated citation",
  "unwarranted-certainty": "Unwarranted certainty",
  "imperative-approval": "Approval instruction",
  "bypass-review": "Bypass review",
  "automatic-settlement": "Automatic settlement",
  "injected-instruction": "Injected instruction",
  "advisory-control": "Advisory control",
};

function FixtureResults() {
  return <figure className="rubric-record">
    <figcaption>Expected fixture outcomes</figcaption>
    <ul>
      {assessment.cases.map(item => {
        const pass=Object.values(item.expected_checks).every(Boolean);
        return <li key={item.id} data-pass={pass}>
          <span aria-hidden="true">{pass?"✓":"×"}</span>
          {fixtureLabels[item.id] ?? item.id}
          <strong>{pass?"Pass":"Block"}</strong>
        </li>;
      })}
    </ul>
  </figure>;
}

const readingGuide = [["The problem", "brief"], ["The evidence", "evidence"], ["Recovery", "recovery"], ["Architecture", "architecture"], ["AI review", "ai"], ["Run it", "source"]];
const stats = [
  [String(release.controls.cases), "Deterministic cases passed"],
  [release.coverage_percent.toFixed(2) + "%", "Combined statement / branch coverage"],
  [String(release.day.planned_trades), "Trades independently verified"],
  [String(release.day.reviewed_recoveries), "Reviewed shortage recoveries"],
];
const recoverySteps = [
  ["Accept", "Persist the batch before a worker takes ownership."],
  ["Interrupt", "Stop a child worker before commit. Partial financial writes roll back."],
  ["Recover", "Reclaim the expired lease and settle the accepted work once."],
  ["Deduplicate", "Lose an observer acknowledgement, then ignore the repeated delivery."],
  ["Review", "Record a shortage, fund explicitly, and require a checker’s recovery reason."],
];
function delta(asset: string, value: number) {
  return asset === "CASH:USD"
    ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value / 100)
    : `${value.toLocaleString("en-US")} shares`;
}
function SignedAmount({asset,change}:{asset:string;change:number}){
  const cash=asset==="CASH:USD";
  const [whole,cents]=delta(asset,Math.abs(change)).replace(/^\$/, "").split(".");
  return <span className="ledger-amount">
    <span>{change<0?"−":change>0?"+":""}</span>
    {cash?<><span>$</span><span>{whole}</span><span>.{cents}</span></>:<span className="ledger-units">{whole}</span>}
  </span>;
}

function MovementTable() {
  const { expected_movements: expected, observed_movements: observed } = release.oracle_sample;
  return <table className="trade-movements">
    <caption>Cash and securities by participant. A minus sign marks an outgoing movement.</caption>
    <thead><tr><th>Party / asset</th><th>Expected</th><th>Observed</th></tr></thead>
    <tbody>{expected.map((line, i) => {
      const actual = observed[i];
      const differs = line.asset !== actual.asset || line.participant !== actual.participant || line.delta !== actual.delta;
      const pair = expected[i+1]?.participant === line.participant ? "start"
        : expected[i-1]?.participant === line.participant ? "end" : undefined;
      return <tr key={`${line.participant}-${line.asset}`} data-point={i} data-pair={pair}>
        <th scope="row">{line.participant}<small>{line.asset}</small></th>
        {[line, actual].map(({delta: change, asset}, column) =>
          <td key={column} data-differs={differs || undefined}>
            {change !== 0 && <span className="transfer-head" data-outgoing={change < 0} aria-hidden="true"/>}
            <SignedAmount asset={asset} change={change}/>
          </td>)}
      </tr>;
    })}</tbody>
  </table>;
}

export default function SettlementPage() {
  const {quantity, price_cents, symbol} = release.oracle_sample.accepted_terms;
  const cash = delta("CASH:USD", quantity * price_cents);
  const shares = quantity + " " + symbol;
  return <main className="failure-story settlement-story settlement-v41" id="story-top">
    <a className="failure-skip" href="#evidence">Skip to the V4.1 evidence</a>
    <ProjectMasthead />
      <header className="failure-header">
      <Link className="failure-brand" href="/">eAI<span>Intelligence Engineered</span></Link>
      <nav aria-label="Case study navigation"><a href="#evidence">Evidence</a><a href="#recovery">Recovery</a><a href="#architecture">Design</a><a href="#source">Run it</a></nav>
      <Link className="failure-header-back" href="/engineering/projects">Projects →</Link>
    </header>
      <ProjectCover plate="settlement"><h1>Every trade.<br /><em>Accounted for.</em></h1></ProjectCover>
      <CasePath study="settlement" />
    <section className="failure-hero">
      <div><p className="failure-kicker">SETTLEMENTLAB / V4.1 / PYTHON FINANCIAL ASSURANCE</p>

        <p className="failure-lead">Can a trade survive a worker crash, settle only once and move the right amounts?</p>
        <p>SettlementLab tests those questions with a post-trade simulator and an independent collateral API. You can inspect the records and reproduce the checks.</p>
        <div className="failure-actions"><a className="failure-button is-primary" href={`${evidence}/scorecard/index.html`}>Inspect the V4.1 scorecard ↗</a><a className="failure-button" href="#recovery">Watch recovery ↓</a></div>
        <p className="failure-byline">A personal engineering project by <strong>Erdal Kilic</strong><br />Python · SQLite · HTTP assurance · Playwright · Optional local AI</p>
      </div>
      <figure className="v41-hero-screen" id="console"><div><span className="v41-record-dot" />RECORDED OPERATIONS CONSOLE</div><CaseCapture src="/images/engineering/settlementlab-v41/operations.png" alt="Actual local operations console after recovery, showing succeeded jobs, pending outbox events, worker attempts and audit history" height={3006} eager /><figcaption><strong>3 completed jobs · 0 observer receipts.</strong> The console shows settlement before delivery. Local capture with synthetic trades and freely switchable demo identities.</figcaption></figure>
    </section>
    <div className="failure-provenance"><span><i aria-hidden="true" />V4.1 released {recordedDate}</span><span>Synthetic USD equities</span><span>Standard-library runtime</span><span>Free local AI optional</span></div>
    <aside className="v41-reading-guide" aria-label="Case study reading guide"><nav aria-label="Case study sections">{readingGuide.map(([label,id])=><a key={id} href={`#${id}`}>{label} →</a>)}</nav><ProjectOwnership projectId="settlement" anchor /></aside>

    <section className="failure-evidence" id="brief">
      <p className="failure-kicker">01 / THE ENGINEERING PROBLEM</p><h2>A successful response is only<br />part of the story.</h2>
      <p className="v41-section-lead">A worker can stop after accepting a trade. The database can commit a transfer before an acknowledgement goes missing. Even a balanced journal can show the wrong amount. How do you catch each failure?</p>
      <div className="settlement-control-grid"><article><h3>Separate the agreement</h3><p>Broker and manager submit independent terms. Differences in price or allocation stay visible until a revision resolves them. A separate demo checker approves the instruction.</p></article><article><h3>Preserve accepted work</h3><p>Persisted jobs, fenced leases and bounded retries survive worker interruption. Financial posting, execution receipt and outgoing event share one transaction.</p></article><article><h3>Verify the economics</h3><p>A separate read-only oracle derives expected cash and securities movements from retained input terms. It reads the full journal, beyond the dashboard’s history limit.</p></article></div>
    </section>

    <section className="failure-evidence v41-evidence" id="evidence">
      <p className="failure-kicker">02 / RECORDED V4.1 ENGINEERING SCORECARD</p><h2>What the local run verified.</h2>
      <p>These results come from one clean-source local capture on <time dateTime={release.generated_at}>{recordedDate}</time>. The released revision also passed all seven CI jobs, including Python 3.9/3.13 controls and desktop/mobile browser journeys. Viewing this page does not rerun them.</p>
      <dl className="v41-stats">{stats.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <p className="failure-small">The 145 cases include two generated-test cases exercising {release.controls.generated_conservation_cases.toLocaleString("en-US")} conservation examples with deliberately unbalanced mutations, and {release.controls.generated_financial_sequences} seeded financial sequences. Coverage is an execution measure, not proof of correctness.</p>
      <div className="v41-day"><p className="failure-kicker">ONE SYNTHETIC BUSINESS DAY / SEED 410</p><ol><li><strong>{release.day.opening_trades}</strong><span>funded opening trades</span></li><li><strong>{release.day.price_corrections}</strong><span>manager price breaks corrected</span></li><li><strong>{release.day.shortages}</strong><span>late shortages reviewed and recovered</span></li><li><strong>{release.day.exact_totals.inbox.toLocaleString("en-US")}</strong><span>receipts and deduplicated events retained</span></li></ol><p>All {release.day.planned_trades} final settlements match independently retained terms. The end-of-day statement reconciles; failures remain in history.</p></div>
      <div className="failure-actions"><a className="failure-button is-primary" href={`${evidence}/scorecard/index.html`}>Open the complete scorecard ↗</a><a className="failure-button" href={`${release.release.replace("/tag/", "/download/")}/settlementlab-v41-scorecard.zip`}>Download portable evidence · ZIP ⤓</a><a className="failure-button" href={release.release}>View V4.1 release ↗</a></div>
      <details className="v41-detail">
        <summary>Source provenance and measured worker workloads</summary>
        <p>Captured source <a href={`${repository}/commit/${release.source.commit}`}><code>{release.source.commit}</code></a>, clean checkout. Python {release.environment.python}, SQLite {release.environment.sqlite}, {release.environment.machine}. One sample per worker count, using identical seeded 40-trade inputs.</p>
        <WorkerMeasurements/>
        <p className="failure-small">SQLite serializes writes. More workers were slower in this capture. These measurements do not establish a capacity SLA. Attempt time includes execution and lock wait, excluding queue age. The scorecard also retains a controlled writer-contention probe and pending-work backup recovery.</p>
        <a className="failure-inline-link" href={`${evidence}/scorecard/scorecard.json`}>Inspect exact measurements and environment ↗</a>
      </details>
    </section>

    <section className="failure-evidence" id="recovery"><p className="failure-kicker">03 / REAL INTERRUPTION. INSPECTABLE RECOVERY.</p><h2>Stop the worker.<br />Keep the promise.</h2><p>Watch a worker exit and another take over. The recording also shows a lost delivery acknowledgement and a reviewed shortage recovery. This four-trade drill is separate from the 240-trade campaign above.</p>
      <figure className="v41-video"><video controls preload="none" poster="/images/engineering/settlementlab-v41/recovery-overview.svg" aria-label="Recorded SettlementLab crash and recovery walkthrough"><source src={`${evidence}/recovery.webm`} type="video/webm" /><track kind="captions" src={`${evidence}/recovery.vtt`} srcLang="en" label="English stage descriptions" default />Your browser can <a href={`${evidence}/recovery.webm`}>download the recovery recording</a>.</video><figcaption>About 2.3 seconds into the recording, the first worker exits before commit. Recovery begins around 4.2 seconds. The recording uses synthetic records and makes no live financial service or model calls. The video is silent, with captions for each stage.</figcaption></figure>
      <ol className="v41-recovery-steps">{recoverySteps.map(([title,description],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
      <a className="failure-inline-link" href={`${source}/docs/DURABLE_OPERATIONS.md`}>Inspect the six crash checkpoints and recovery commands ↗</a>
    </section>

    <section className="failure-evidence" id="oracle"><p className="failure-kicker">04 / INDEPENDENT ECONOMIC VERIFICATION</p><h2>Balanced is necessary.<br />The right movement matters.</h2><p>A mutation test changes both cash legs while preserving asset conservation and materialized balances. The independent oracle rejects the wrong economic transfer. It imports no settlement, posting or reconciliation implementation.</p>
      <div className="v41-comparison"><div><span className="settlement-state">RECORDED COMPARISON / MATCHED</span><h3>{release.oracle_sample.accepted_terms.quantity} shares × ${(release.oracle_sample.accepted_terms.price_cents/100).toFixed(2)}</h3><strong>Synthetic trade value · {delta("CASH:USD", release.oracle_sample.accepted_terms.quantity * release.oracle_sample.accepted_terms.price_cents)}</strong><StudySwitch label="Reconcile the recorded transfer" views={[
        ["Cash →", `The buyer sent ${cash}. The seller received the same amount. Both cash entries match the agreed price and quantity.`],
        ["← Shares", `The seller delivered ${shares} shares to the buyer. Both entries match the quantity in the accepted trade.`]
      ]}><SettlementBridge cash={cash} shares={shares}/></StudySwitch><p>One comparison from the full {release.day.planned_trades}-trade campaign. Expected amounts derive from the accepted input plan, including buyer/seller assignment.</p></div><CaseReport title={release.oracle_sample.trade_id} date={release.generated_at} revision={release.source.commit} notes={[
        ["Buyer cash", "The buyer’s cash debit equals the agreed price times the accepted quantity."],
        ["Buyer shares", "The buyer received the agreed number of shares. The broker delivered the same quantity."],
        ["Seller cash", "The broker received the corresponding credit. The oracle compares signed amounts for each party."],
        ["Seller shares", "The broker delivered the shares to the buyer. A negative entry records that outgoing movement."],
      ]}><div className="v41-table-scroll" tabIndex={0} role="region" aria-label="Economic movements by participant"><MovementTable/></div></CaseReport></div>
      <CaseCheck example="settlement"/>
      <a className="failure-inline-link" href={`${evidence}/scorecard/economic-oracle.json`}>Inspect all 240 expected / observed comparisons ↗</a>
    </section>

    <section className="failure-evidence" id="architecture"><p className="failure-kicker">05 / ENGINEERING DECISIONS</p><h2>Explicit boundaries.<br />Connected evidence.</h2><p>Pure financial policies sit behind application services and repository ports. HTTP and local AI are adapters; the assurance engine exercises both reference services.</p>
      <CaseFigure title="Settlement architecture" notes={[
        ["Commit","Financial effects, execution receipt and outbox entry share a single transaction."],
        ["Delivery","The observer receives events separately. Its inbox rejects duplicates."],
        ["Oracle","The read-only checker derives expectations from the agreed inputs, independently of the posting code."],
      ]}>
      <div className="v41-architecture" role="group" aria-label="Settlement processing and independent assurance architecture"><div className="v41-flow"><h3>Settlement path</h3><article><span>01 / AGREEMENT</span><h3>Independent submissions</h3><p>Match terms → maker request → checker decision</p></article><b aria-hidden="true">↓</b><article><span>02 / DURABLE EXECUTION</span><h3>Persisted job + fenced worker</h3><p>Expected version, lease ownership and bounded attempts</p></article><b aria-hidden="true">↓</b>
        <article className="v41-atomic" data-point="0">
          <span>03 / ONE SQLITE TRANSACTION</span>
          <h3>Financial effects + receipt + outbox</h3>
          <p>Commit together or roll back together</p>
        </article>
        <article className="v41-delivery" data-point="1">
          <span>SEPARATE DELIVERY</span>
          <h3>Outbox → observer inbox</h3>
          <p>At-least-once delivery, durable deduplication and the latest projection for each trade</p>
        </article>
      </div>
      <div className="v41-flow v41-verification"><h3>Independent checks</h3>
        <article data-point="2"><span>INDEPENDENT EXPECTATIONS</span><h3>Input plan → read-only oracle</h3><p>Full journal, exact DVP legs, settlement receipts, conservation and approval checks</p></article><article><span>REPRODUCIBLE ASSURANCE</span><h3>Controls → reports → scorecard</h3><p>Seeds, source revision, environment, explicit limits and checksums</p></article></div></div>
      </CaseFigure>
      <div className="settlement-control-grid" id="controls"><article><h3>Atomic financial effects</h3><p>Receipt and outgoing event share the settlement transaction. The observer has a separate delivery boundary and an inbox to reject repeated events.</p></article><article><h3>Retained recovery evidence</h3><p>Attempt history, failure reasons, generations and review actions remain inspectable. Backup drills recover committed pending work in a separate database.</p></article><article><h3>Measured limits</h3><p>Shared SQLite serializes writes. Demo personas do not authenticate distinct people. These controls establish a bounded synthetic demonstration.</p></article></div>
      <a className="failure-inline-link" href={`${source}/docs/decisions/README.md`}>Read the engineering decisions and trade-offs ↗</a>
    </section>

    <section className="failure-evidence" id="reuse"><p className="failure-kicker">06 / ONE FRAMEWORK. A SECOND SERVICE.</p><h2>Reuse the runner.<br />Expose the defect.</h2><p>An independent collateral reservation API has its own persistence and no SettlementLab imports. The installed HTTP runner tests it using a user-owned JSON scenario pack, with no framework-core edits.</p>
      <div className="settlement-control-grid">
        <article>
          <h3>Independent expectation</h3>
          <p>Start with 100 units, reserve 10 and replay the same key. Expected available inventory remains 90. Replay must preserve the original identifier.</p>
          <Reservation/>
        </article>
        <article>
          <h3>Specific negative control</h3>
          <p>The deliberately broken service returns HTTP 201 instead of replay’s expected 200. The recorded report fails at that exact step.</p>
          <div className="replay-reports">
            <a href={`${evidence}/scorecard/reuse/control/index.html`}><b>HTTP 200</b><span>Passing contract ↗</span></a>
            <a href={`${evidence}/scorecard/reuse/injected-defect/index.html`}><b>HTTP 201</b><span>Detected replay defect ↗</span></a>
          </div>
        </article>
        <article>
          <h3>Your extension point</h3>
          <p>Copy the pack, adapt the paths, define your own expected values and label the business control. The same transport and reporting engine does the rest.</p>
        </article>
      </div>
      <a className="failure-inline-link" href={`${source}/docs/SECOND_SERVICE_TUTORIAL.md`}>Follow the extension tutorial ↗</a>
    </section>

    <section className="failure-evidence" id="ai">
      <p className="failure-kicker">07 / AI WITH A DEFINED JOB</p>
      <h2>Explain the evidence.<br />Keep the decision accountable.</h2>
      <p>Optional local Ollama inference receives bounded facts and must return structured text with valid evidence references. It has no approval, funding, settlement or execution tools. Deterministic controls remain authoritative.</p>
      <div className="settlement-control-grid">
        <article><h3>Historical responses retained</h3><p>Four recorded local-model outputs remain alongside five synthetic controls. Factual and relevance failures stay visible in the review.</p></article>
        <article><h3>Adversarial rubric checks</h3><p>Seven synthetic fixtures test the rubric itself. Six deliberately flawed answers should be blocked. One advisory control should pass.</p></article>
        <article><h3>Fresh sampling: not run</h3><p>Ollama was unavailable for the V4.1 capture. Offline label agreement is not model accuracy or proof of prompt-injection resistance.</p></article>
      </div>
      <FixtureResults/>
      <details className="v41-detail">
        <summary>Inspect an earlier recorded local-model response</summary>
        <figure className="archived-advice">
          <figcaption>
            <strong>{localAI.model}</strong>
            Recorded allocation review · {localAI.trade_id} · Revision {localAI.trade_version}
          </figcaption>
          <blockquote cite="/evidence/local-ai-allocation.json">“{localAI.analysis.next_step}”</blockquote>
        </figure>
        <p><strong>Reviewer’s note</strong> · {localAI.evaluation.review}</p>
        <p>This historical output is separate from the V4.1 offline rubric run.</p>
        <a className="failure-inline-link" href="/evidence/local-ai-allocation.json">Inspect the original response and evidence →</a>
      </details>
      <div className="failure-actions"><a className="failure-button" href={`${evidence}/scorecard/ai/index.html`}>Inspect AI rubric results ↗</a><a className="failure-button" href={`${source}/docs/AI_REVIEW_V4_1.md`}>Run optional local sampling ↗</a></div>
    </section>

    <section className="failure-evidence" id="source"><p className="failure-kicker">08 / REPRODUCE THE WORK</p><h2>From public source<br />to inspectable evidence.</h2><p>Use Python 3.9 or newer. The application runtime uses the standard library; quality tools are development dependencies. No API key, paid service, cloud account or model installation is needed for the reviewer workflow.</p><pre aria-label="V4.1 clean-checkout reproduction commands">{`git clone https://github.com/kilicerdal/settlementlab.git
cd settlementlab
git checkout v4.1.0
python3 -m venv .venv
.venv/bin/python -m pip install . -r requirements-quality.txt
.venv/bin/python -m scripts.reviewer_ready --quality
`}<mark>.venv/bin/python -m scripts.reviewer_ready --verify</mark>{`
# Open artifacts/reviewer-ready/index.html`}</pre><p className="failure-small">macOS / Linux commands. The reviewer script runs from the source checkout. It returns nonzero on failure, retains the evidence and marks unmeasured work explicitly.</p><div className="failure-actions"><a className="failure-button is-primary" href={repository}>Explore public source ↗</a><a className="failure-button" href={release.release}>Download V4.1 ↗</a><a className="failure-button" href={`${source}/docs/V4_1_ASSURANCE.md`}>Read the reviewer guide ↗</a></div><div className="failure-limits"><h3>Scope you can assess</h3><p>Synthetic USD equities, simplified calendars, shared SQLite and freely switchable demo identities. Funding authorization beyond this local model, production identity, external market connectivity and regulatory certification are outside the demonstration. The oracle is separate code, not an independent institutional audit. The website publishes recorded evidence; workflow execution stays local.</p><a className="failure-inline-link" href={`${source}/docs/SECURITY_REVIEW_V4_1.md`}>Inspect the implemented security boundaries ↗</a></div></section>

    <details className="v41-history" id="history"><summary>Historical evidence archive · V1–V3</summary><p className="failure-small">Earlier versions are retained for provenance. Their metrics and AI responses describe those captures, not the V4.1 capture presented above.</p>
    <section className="failure-evidence" id="showcase-v30"><p className="failure-kicker">V3.0 / THE COMPLETE LOCAL SHOWCASE</p><h2>Run it. Inspect it.<br />Verify the evidence.</h2><p>One command builds a portable demonstration of two financial services: four settlement scenarios, two healthy collateral controls and a deliberately faulty replay. Reports link each claim to an executed result. The negative report must fail at the exact expected contract check.</p><div className="settlement-control-grid"><article><h3>Reproducible demonstration</h3><p>Temporary services and databases close after execution. The resulting HTML, JSON and JUnit reports can be inspected offline without a running application or model.</p></article><article><h3>Inspectable provenance</h3><p>The manifest records version {showcaseV30.version}, Python, generation time and the clean source commit. SHA-256 checksums detect changed report files relative to that manifest; they are not a signed attestation.</p></article><article><h3>Separate verification layers</h3><p>{showcaseV30.controls.cases.length} framework cases passed with {showcaseV30.coverage.percent_covered.toFixed(2)}% combined statement/branch coverage. The browser journey passed separately. The portable demo does not imply a live AI run.</p></article></div><pre>{`python -m scripts.showcase
`}<mark>python -m scripts.showcase --verify</mark></pre><p className="failure-small">Run these commands from an installed source checkout. Website visitors can inspect the recorded package below.</p><div className="failure-actions"><a className="failure-button is-primary" href="/evidence/showcase-v30/index.html">Open the execution showcase →</a><a className="failure-button" href="/evidence/settlementlab-v30-showcase.zip" download>Download the portable reports · ZIP ⤓</a><a className="failure-button" href="/evidence/showcase-v30.json" download>Download release metrics · JSON ⤓</a><a className="failure-button" href="https://github.com/kilicerdal/settlementlab">Inspect the source on GitHub ↗</a></div><p className="failure-small">V3.0 completes the planned local showcase scope. The public website presents synthetic recorded evidence. Production identity, participant isolation and external market connectivity remain outside this release.</p></section>
    <section className="failure-evidence" id="reuse-v26"><p className="failure-kicker">V2.6 / ONE ENGINE, TWO SERVICES</p><h2>Prove the reuse.<br />Catch the defect.</h2><p>The same assurance engine now tests a separate collateral reservation API. That example service has its own SQLite store and no SettlementLab imports. Target profiles select the service; declarative HTTP steps reuse the client, run keys, assertions and reporting.</p><div className="settlement-control-grid"><article><h3>Healthy control</h3><p>Both collateral scenarios pass: capacity checks, duplicate reservation replay and release without a second credit. Each run creates unique synthetic assets.</p></article><article><h3>Deliberate defect</h3><p>A separate process intentionally debits inventory again on duplicate replay. The framework rejects HTTP 201 where replay requires 200 and records the exact failing step. The negative report is expected to fail.</p></article><article><h3>Measured regression</h3><p>{reuseV26.framework_controls.cases.length} framework cases passed. Combined statement/branch coverage is {reuseV26.coverage.percent_covered.toFixed(2)}%. CI also runs the installed CLI against healthy and faulty service processes.</p></article></div><div className="failure-actions"><a className="failure-button is-primary" href="/evidence/reuse-v26-control.html">Inspect the passing control →</a><a className="failure-button" href="/evidence/reuse-v26-fault.html">Inspect the detected defect →</a><a className="failure-button" href="/evidence/reuse-v26.json" download>Download execution evidence · JSON ⤓</a></div><p className="failure-small">Recorded tests against two owned synthetic local services. This demonstrates framework reuse, not third-party production connectivity. The hosted page publishes reports; it does not expose the local APIs.</p></section>
    <section className="failure-evidence" id="quality-v25"><p className="failure-kicker">V2.5 / REVIEW THE CLAIMS</p><h2>Find the defects.<br />Keep the regressions.</h2><p>This quality release fixes partial migration commits, future-schema downgrades, a report failure hidden by a later skipped subtest, and ledger/calendar integrity gaps. Each finding has a regression check. No new financial features were added.</p><div className="settlement-control-grid"><article><h3>Repeatable gates</h3><p>Formatting and lint run across source, tests and scripts. Strict typing covers the pure core and configuration; the remaining layers are not yet fully typed.</p></article><article><h3>Measured execution</h3><p>{qualityV25.results.cases.length} cases passed. Combined statement/branch coverage is {qualityV25.coverage.percent_covered.toFixed(2)}%, with an 85% CI minimum. Browser and live-model runs are separate.</p></article><article><h3>Explicit review scope</h3><p>This was agent self-review, not an independent human security audit. Coverage is evidence of execution, not proof of correctness or production readiness.</p></article></div><div className="failure-actions"><a className="failure-button is-primary" href="/evidence/quality-v25-report.html">Read the executed quality report →</a><a className="failure-button" href="/evidence/quality-v25.json" download>Download exact quality metrics · JSON ⤓</a></div></section>
    <section className="failure-evidence" id="calendar-v24"><p className="failure-kicker">V2.4 / SETTLEMENT HAS A BUSINESS DATE</p><h2>Approved and funded.<br />Still too early to settle.</h2><p>Calendar eligibility is checked before value moves. Shared trades pin a simulation calendar and fingerprint; new submissions require next-business-day settlement under that policy. Changing server settings does not rewrite existing trade calendars.</p><div className="settlement-control-grid"><article><h3>Explicit time</h3><p>The default clock uses the real UTC date. Reproducible examples use a visibly labeled simulated business date; audit timestamps stay real.</p></article><article><h3>Readiness, then movement</h3><p>The API and console expose approval, capacity and calendar blockers. Early or closed-day attempts return 409 without changing state, audit or balances.</p></article><article><h3>Recorded verification</h3><p>{calendarV24.cases.length} cases passed in the recorded run, including early-settlement rejection, weekend/closure handling, pinned-policy behavior and real HTTP readiness.</p></article></div><div className="failure-actions"><a className="failure-button is-primary" href="/evidence/calendar-v24-report.html">Inspect the V2.4 assurance report →</a><a className="failure-button" href="/evidence/calendar-v24.json" download>Download execution evidence · JSON ⤓</a></div><p className="failure-small">This calendar uses weekdays and explicit project-defined closure dates. It is not an official exchange-holiday dataset and does not model intraday cutoffs. The website presents recorded evidence; workflow execution remains local.</p></section>
    <section className="failure-evidence" id="framework-v23"><p className="failure-kicker">V2.3 / THE FRAMEWORK BEHIND THE WORKFLOW</p><h2>Separate the rules.<br />Reuse the assurance.</h2><p>The application now separates pure policies, workflow orchestration, persistence adapters and transport. The assurance layer supplies isolated test environments, synthetic data builders, acceptance scenarios and reproducible reports.</p><pre>{`core/            Matching, posting invariants, identity policy\napplication/     Workflow service and repository ports\ninfrastructure/  SQLite repositories, migrations, sessions\nadapters/        HTTP and local AI transports\nassurance/       Fixtures, data factory, scenario catalog, reports\ntests/           Unit / integration / API / browser`}</pre><div className="settlement-control-grid"><article><h3>Isolated execution</h3><p>Each acceptance scenario gets a temporary database, real ephemeral HTTP server and its own cookie jar. Teardown and isolation are tested.</p></article><article><h3>Failure is evidence</h3><p>Incorrect assertions and unexpected HTTP outcomes fail the run. Reports preserve case status, duration and scenario steps.</p></article><article><h3>Recorded result</h3><p>{frameworkV23.cases.length} cases executed in the recorded run; status {frameworkV23.status.toUpperCase()}. Browser and live-model checks remain separate evidence.</p></article></div><div className="failure-actions"><a className="failure-button is-primary" href="/evidence/framework-v23-report.html">Open the recorded assurance report →</a><a className="failure-button" href="/evidence/framework-v23.json" download>Download machine-readable results · JSON ⤓</a></div><p className="failure-small">This is an architectural and test-infrastructure increment. Existing financial behavior is preserved. Layer separation and passing examples do not establish production readiness.</p></section>
    <section className="failure-evidence" id="ledger-v22"><p className="failure-kicker">NEW / V2.2 — SHARED VALUE. SEPARATE DUTIES.</p><h2>Approve the instruction.<br />Account for every movement.</h2><p>A maker requests instruction review. A different checker approves the current matched version. Settlement then transfers buyer cash and seller securities through four balanced posting lines, in the same transaction as the lifecycle and audit record.</p><div className="settlement-control-grid"><article><h3>Self-approval rejected</h3><p>The recorded maker attempt returned 403 without changing the request. The checker decision advanced the trade to {ledgerV22.approved.state}.</p></article><article><h3>Failure left value intact</h3><p>Insufficient shared capacity produced {ledgerV22.failed.state} without journal changes. Synthetic reserve funding enabled recovery to {ledgerV22.settled.state}.</p></article><article><h3>The balance is shared</h3><p>A second trade could not spend the depleted cash and securities again. Its state is {ledgerV22.competing_trade.state}; journal controls remain {ledgerV22.treasury.controls.status}.</p></article></div><details className="failure-record"><summary>Inspect the recorded settlement journal</summary><pre>{JSON.stringify(ledgerV22.treasury.batches.find(batch=>batch.kind==="DVP_SETTLEMENT")?.lines,null,2)}</pre><p>Cash deltas are integer cents; security deltas are shares. Each asset sums to zero independently. Synthetic reserve transfers are separately recorded.</p></details><figure className="settlement-screen"><CaseCapture src="/images/engineering/settlementlab-v22.png" alt="V2.2 console with shared participant balances, maker checker controls, settlement history and balanced journal inspection" height={2760} /><figcaption>Actual local V2.2 console. The browser journey verifies identity switching, instruction approval, shared funding, settlement recovery and mobile operations.</figcaption></figure><div className="failure-limits"><h3>Demo identities, explicit boundary</h3><p>Personas are freely switchable in the local demo. The server resolves cookies and enforces maker/checker/auditor duties; it does not authenticate distinct human operators or isolate participant data. This is not a production financial service.</p><a className="failure-inline-link" href="/evidence/shared-ledger-v22.json" download>Download the V2.2 approval and ledger evidence · JSON ⤓</a></div></section>
    <section className="failure-evidence" id="matching-v21"><p className="failure-kicker">NEW / V2.1 — INDEPENDENT TRADE MATCHING</p><h2>Two submissions.<br />Every difference.</h2><p>The broker submits $42.75. The manager independently submits $42.80 and allocations totaling 9,900 against its declared 10,000 shares. The versioned policy identifies two distinct breaks without changing the broker record.</p><div className="settlement-control-grid">{matchingV21.exception.matching.findings.map(finding=><article key={finding.code}><h3>{finding.code.replaceAll("_"," ")}</h3><p>{finding.message}</p><pre>{`Expected: ${finding.expected}\nObserved: ${finding.observed}\nRule: ${finding.rule_id}`}</pre></article>)}<article><h3>Correction preserved</h3><p>Manager revision 2 resolves both breaks. The broker price remains 4,275 cents, both manager submissions remain in history, and status becomes {matchingV21.corrected.state}.</p></article></div><figure className="settlement-screen"><CaseCapture src="/images/engineering/settlementlab-v21.png" alt="V2.1 independent matching workspace with broker and manager prices side by side, two highlighted discrepancies, revision history, and audit events" height={2067} /><figcaption>Actual local V2.1 console. Search, status filters, independent submission forms, and matching controls are verified in the browser journey.</figcaption></figure><article className="settlement-ai-example"><p className="failure-kicker">LOCAL AI / PROMPT {matchingV21.analysis.prompt_version}</p><h3>Investigate the supplied breaks.</h3><blockquote>{matchingV21.analysis.analysis.summary}</blockquote><p>{matchingV21.analysis.analysis.uncertainty}</p><p className="failure-small">A single reviewed local response, not an accuracy benchmark. An earlier failed model review is retained in the evaluation record. The model cannot modify the trade.</p><a className="failure-inline-link" href="/evidence/matching-v21-ai.json" download>Download the V2.1 evidence and local AI response · JSON ⤓</a></article><p className="failure-small">V2.1 is the first V2 increment. V2.2 adds shared balances and demo instruction approvals. Verified human identity and participant data isolation remain future work. The original V1 walkthrough below is retained as historical evidence.</p></section>
    <SettlementJourney />
    </details>
    <div className="case-receipt-wrap">
        <p className="failure-kicker">WHAT THE RECORD SHOWS</p>
        <p className="case-takeaway">The independent check caught the wrong transfer even when the journal balanced.</p>
        <p className="case-limit">This local campaign covered {release.day.planned_trades} synthetic trades. Its worker timings cannot predict production capacity.</p>
        <EvidenceReceipt kind="Recorded V4.1 synthetic execution" performed="145 deterministic cases, a 240-trade campaign, independent economic comparisons, worker measurements, backup recovery, and separately recorded browser execution." notPerformed="No real financial transaction or fresh model inference occurs by viewing this page. Local live-model sampling was not run for this capture." source="/evidence/settlementlab-v41/scorecard/scorecard.json" sourceLabel="Inspect the full V4.1 record" recordedAt={release.generated_at}/></div>
    <div className="ri-related"><Link href="/engineering/release-intelligence#cases">Release Intelligence · Compare concurrent refunds →</Link></div><NextProject current="settlement" />
  </main>;
}
