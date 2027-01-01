import CaseReport, {CaseCheck, CaseFigure} from "@/components/engineering/CaseReport";
import { ClaimPath } from "../projects/StudyPlates";
import CasePath from "../order-once/CasePath";
import ProjectMasthead from "@/components/ProjectMasthead";
import NextProject from "../NextProject";
import ProjectCover from "@/components/engineering/ProjectCover";
import EvidenceReceipt from "@/components/EvidenceReceipt";
import CaseRouteMap from "@/components/engineering/CaseRouteMap";
import "../main-showcase.css";
import CaseDiscussion from "@/components/engineering/CaseDiscussion";
import type { Metadata } from "next";
import Link from "next/link";
import ClaimRedeliveryExplorer from "@/components/engineering/ClaimRedeliveryExplorer";
import recorded from "../../../../public/evidence/claim-redelivery.json";
import { checkedClaims, type ClaimCapture } from "@/lib/linked-evidence";
import "../order-once/story.css";
const capture: ClaimCapture = recorded;
checkedClaims(capture);
const source = `${capture.source.repository}/blob/${capture.source.commit}`;
const claimSources = [
  {
    heading: "Implementation",
    links: [
      [
        "Claim API and atomic upsert",
        "app/server.js",
        "Inspect request hashes, replay responses and conflicts.",
      ],
      [
        "Queue acknowledgement ordering",
        "app/sqsClaimsProcessor.js",
        "Processing precedes acknowledgement; failures are retained and reported.",
      ],
      [
        "Bucket/object idempotency key",
        "app/claimsProcessor.js",
        "Follow the stable ingestion key into the API request.",
      ],
      [
        "Database uniqueness",
        "docker/init.sql",
        "Inspect the unique index on the idempotency key.",
      ],
    ],
  },
  {
    heading: "Evidence and regression tests",
    links: [
      [
        "Capture and independent observations",
        "scripts/capture-redelivery.js",
        "Inspect the actual queue replay, HTTP outcomes and database queries.",
      ],
      [
        "Failure and retry regressions",
        "tests/integration/queueFailures.spec.js",
        "Inspect acknowledgement loss, changed content and later valid messages.",
      ],
    ],
  },
];

export const metadata: Metadata = {
  twitter: {card:"summary_large_image",title:'The claim that arrived twice',description:"Recorded synthetic engineering evidence and source you can inspect.",images:["/images/engineering/claim-twice-share.png"]},
  title: "The claim that arrived twice | eAI Engineering",
  description:
    "Follow a synthetic healthcare claim through an injected acknowledgement failure, local queue redelivery and PostgreSQL deduplication. Inspect recorded evidence and pinned source.",
  alternates: {
    canonical: "https://www.eai.engineering/engineering/claim-twice",
  },
  openGraph: {
    title: "The claim that arrived twice",
    description:
      "One claim record. Two deliveries. Local evidence you can inspect.",
    url: "https://www.eai.engineering/engineering/claim-twice",
    type: "article",
    images: [
      {
        url: "https://www.eai.engineering/images/engineering/claim-twice-share.png",
        width: 1200,
        height: 630,
        alt: "eAI engineering case study: the claim that arrived twice",
      },
    ],
  },
};
export default function ClaimTwicePage() {
  return (
    <main className="failure-story" id="story-top">
      <a className="failure-skip" href="#delivery">
        Skip to the recorded delivery stages
      </a>
      <ProjectMasthead />
      <header className="failure-header">
        <Link href="/" className="failure-brand" aria-label="eAI Intelligence Engineered home">
          eAI <span>Intelligence Engineered</span>
        </Link>
        <nav aria-label="Case study navigation">
          <a href="#delivery">The delivery</a>
          <a href="#evidence">The evidence</a>
          <a href="#decisions">The decision</a>
          <a href="#source">The code</a>
        </nav>
        <Link className="failure-header-back" href="/engineering/projects">Projects →</Link>
      </header>
      <ProjectCover plate="healthcare"><h1>
            The claim that arrived <em>twice.</em>
          </h1></ProjectCover>
      <CasePath study="claims" />
      <ClaimRedeliveryExplorer capture={capture}><ClaimPath /></ClaimRedeliveryExplorer>
      <details className="retry-notes" id="claim-flow">
        <summary>How the worker stores a claim · architecture and brief</summary>
        <section className="failure-hero" aria-labelledby="claim-brief-heading">
          <div>
            <p className="failure-kicker">THE 60-SECOND BRIEF</p>
            <h2 id="claim-brief-heading">An unacknowledged message can return.</h2>
            <p>
              The database commits the claim before the worker acknowledges the message. If the same message returns, the worker checks the bucket and object key. Matching content returns the original claim. Changed content produces a conflict and leaves the original record intact.
            </p>
            <dl className="claim-summary">
              <div>
                <dt>Matching redelivery</dt>
                <dd>201 · same claim</dd>
              </div>
              <div>
                <dt>Changed content</dt>
                <dd>409 · original preserved</dd>
              </div>
              <div>
                <dt>Persisted records</dt>
                <dd>One throughout this capture</dd>
              </div>
            </dl>
            <p className="failure-byline">Node.js · PostgreSQL · Local S3/SQS simulation</p>
            <Link href="/engineering/order-once" className="failure-inline-link">Compare the checkout story →</Link>
          </div>
          <CaseFigure title="Local ingestion flow" notes={[
            ["Delivery","The queue can redeliver the same object when acknowledgement fails."],
            ["Storage","Matching content returns the original ID. A changed payload with that key conflicts."],
          ]}>
          <div className="failure-diagram">
            <div className="failure-diagram-top">
              <span>LOCAL INGESTION FLOW</span>
              <span>Moto simulation</span>
            </div>
            <div className="claim-flow">
              <span><small>Input</small>Synthetic S3 object</span>
              <b aria-hidden="true">↓</b>
              <span data-point="0"><small>Delivery</small>Queue → worker</span>
              <b aria-hidden="true">↓</b>
              <span><small>Decision</small>Compare key and content</span>
            </div>
            <div className="failure-diagram-order" data-point="1">
              <span aria-hidden="true">◇</span>
              <div>
                <strong>One persisted claim</strong>
                <small>PostgreSQL keeps one record. Matching retries return its ID. Conflicting content is rejected.</small>
              </div>
            </div>
            <p>Architecture illustration. Recorded stages above.</p>
          </div>
          </CaseFigure>
        </section>
        <div className="failure-provenance">
          <span>
            <i aria-hidden="true" />
            Actual local capture
          </span>
          <span>PostgreSQL + Moto</span>
          <span>Synthetic data only</span>
          <span>No real AWS, patients or payments</span>
        </div>
      </details>
      <CaseRouteMap story="claim-twice" />
      <section
        className="failure-evidence"
        id="evidence"
        aria-labelledby="claim-evidence-heading"
      >
        <div className="failure-section-intro">
          <p className="failure-kicker">02 / INSPECT THE RECORD</p>
          <h2 id="claim-evidence-heading">
            The database tells you what survived.
          </h2>
          <p>
            The API returned 201 on both matching deliveries. Compare the stored claim ID and row count to see whether the retry created a duplicate.
          </p>
        </div>
        <CaseReport title="Claim redelivery · Moto" date={capture.capturedAt} revision={capture.source.commit} notes={[
          ["Commit","The claim was stored before the simulated acknowledgement failure."],
          ["Retry","The worker retrieved the same claim ID. The row count and amount stayed fixed."],
          ["Conflict","Changed content under the same key produced 409. The original amount was preserved."],
        ]}>
        <div
          className="failure-table-scroll claim-table"
          data-fixed={capture.stages.every(stage=>
            stage.persistedClaims===capture.stages[0].persistedClaims &&
            stage.storedAmount===capture.stages[0].storedAmount
          )}
          tabIndex={0}
          role="region"
          aria-label="Claim redelivery evidence"
        >
          <table>
            <caption>
              The row count and stored amount stay fixed across all three stages.
            </caption>
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">HTTP</th>
                <th scope="col">Claims<wbr/><sup className="claim-reference" aria-hidden="true">A</sup></th>
                <th scope="col">Stored amount</th>
              </tr>
            </thead>
            <tbody>
              {capture.stages.map((stage,index) => (
                <tr key={stage.id} data-point={index}>
                  <th scope="row">{stage.title}</th>
                  <td><span className="claim-code" data-conflict={stage.apiStatus===409}>{stage.apiStatus}</span></td>
                  <td>{stage.persistedClaims}</td>
                  <td>{stage.storedAmount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </CaseReport>
        <CaseCheck example="claims"/>
        <details className="failure-record" id="reproduction">
          <summary>Capture provenance and local reproduction</summary>
          <dl>
            <div>
              <dt>Captured</dt>
              <dd>
                <time dateTime={capture.capturedAt}>{capture.capturedAt}</time>
              </dd>
            </div>
            <div>
              <dt>Source commit</dt>
              <dd>
                <code>{capture.source.commit}</code>
              </dd>
            </div>
            <div>
              <dt>Origin</dt>
              <dd>
                Authored synthetic local capture · 0 model calls · 0 real AWS
                calls
              </dd>
            </div>
          </dl>
          <p>{capture.setup}</p>
          <h3>Reproduce locally</h3>
          <div className="claim-terminals">
            <section>
              <h4>Terminal 1 · Keep Moto running</h4>
              <pre>{`git clone ${capture.source.repository}.git
cd ai-healthcare-quality-platform
git checkout ${capture.source.commit}
npm ci
python3 -m venv .venv
.venv/bin/pip install -r requirements-simulator.txt
.venv/bin/moto_server -H 127.0.0.1 -p 4311`}</pre>
            </section>
            <section>
              <h4>Terminal 2 · Capture the replay</h4>
              <pre>{`# In another terminal, with the disposable PostgreSQL lab on 55432:
`}<mark>npm run showcase:capture</mark></pre>
            </section>
          </div>
          <p>
            The local eai_quality PostgreSQL lab is supplied by the Playwright
            showcase’s db:local:start command. The capture uses a fresh
            generated schema and cleans up its queue, object and schema. No real
            patient records or credentials are exported.
          </p>
        </details>
        <a
          className="case-download"
          href="/evidence/claim-redelivery.json"
          download="eai-claim-redelivery.json"
        >
          Download the safe redelivery record ↓
          <small>Three stages of one synthetic claim · JSON · <time>{capture.capturedAt.slice(0,10)}</time></small>
        </a>
      </section>
      <section
        className="failure-decisions"
        id="decisions"
        aria-labelledby="claim-decisions-heading"
      >
        <div className="failure-section-intro">
          <p className="failure-kicker">03 / UNDERSTAND THE DECISION</p>
          <h2 id="claim-decisions-heading">
            Let delivery repeat. Protect persistence.
          </h2>
        </div>
        <div className="failure-decision-list">
          <article>
            <span>01</span>
            <div>
              <h3>Derive a stable ingestion key</h3>
              <p>
                The worker hashes the source bucket and object key. Matching
                deliveries converge on the same stored key instead of creating a
                new claim identifier each time.
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Resolve duplicates atomically</h3>
              <p>
                A PostgreSQL unique index and atomic upsert return the existing
                row for matching content. A request hash detects changed claim
                fields and returns 409 rather than silently replacing the
                original claim.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Acknowledge after successful processing</h3>
              <p>
                Failed processing remains unacknowledged. Later valid messages
                can still be processed. An acknowledgement failure is reported
                rather than being presented as successful completion.
              </p>
            </div>
          </article>
        </div>
        <div className="failure-limits">
          <h3>The boundary matters</h3>
          <p>
            This is a local simulation of at-least-once delivery. Deduplication
            lasts while the claim row is retained. A deployed dead-letter queue,
            production AWS permissions, real identity, operational alerting and
            patient-data controls are not demonstrated here.
          </p>
          <p>
            All data is synthetic. RECEIVED is an ingestion status, not
            approval, adjudication or payment. The captured amount is an input
            field. This case makes no medical, financial or compliance claim.
          </p>
        </div>
      </section>
      <section
        className="failure-sources"
        id="source"
        aria-labelledby="claim-source-heading"
      >
        <div className="failure-section-intro">
          <p className="failure-kicker">04 / REVIEW THE WORK</p>
          <h2 id="claim-source-heading">Inspect each part of the promise.</h2>
          <p>These links are pinned to the exact capture source commit.</p>
        </div>
        {claimSources.map(({heading, links})=>
          <div className="claim-references" key={heading}>
            <h3>{heading}</h3>
            <div className="failure-source-grid">
              {links.map(([title, path, description]) => (
                <a
                  key={path}
                  href={`${source}/${path}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span aria-hidden="true">↗</span>
                  <code>{path}</code>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
      <section
        className="failure-decisions"
        aria-labelledby="claim-contribution-heading"
      >
        <p className="failure-kicker">THE ENGINEERING WORK</p>
        <h2 id="claim-contribution-heading">
          What this project brings together.
        </h2>
        <p>
          Input validation, parameterized persistence, response contracts,
          object ingestion, queue failure handling and reproducible local
          evidence are implemented in the repository. AI development assistance
          supported the work; the runtime evidence on this page comes from
          authored synthetic checks, not a live model.
        </p>
      </section>
      <section className="failure-related">
        <p className="failure-kicker">CONNECT THE STORIES</p>
        <h2>Same principle. Different contracts.</h2>
        <p>
          Checkout replay returns 200 for the original order. Claims ingestion
          returns 201 for the original claim. In both cases, verify identity and
          persisted state instead of assuming the status code alone proves
          correctness.
        </p>
        <div className="failure-actions">
          <Link
            className="failure-button is-primary"
            href="/engineering/order-once"
          >
            Follow the checkout failure ↗
          </Link>
          <a
            className="failure-button"
            href={capture.source.repository}
            target="_blank"
            rel="noreferrer"
          >
            Explore the healthcare repository ↗
          </a>
        </div>
        <p className="failure-small">
          Static recorded evidence. No live queue, model or cloud service is
          started by this page.
        </p>
      </section>
      <div className="case-receipt-wrap">
        <p className="failure-kicker">WHAT THE RECORD SHOWS</p>
        <p className="case-takeaway">The matching delivery kept one claim. Changing the contents under the same key produced a conflict.</p>
        <p className="case-limit">The local capture verifies ingestion only. It says nothing about coverage, adjudication or payment.</p>
        <EvidenceReceipt kind="Historical synthetic capture" performed="A bundled local PostgreSQL and Moto simulation capture with injected acknowledgement loss, tied to its public source commit." notPerformed="No real patient data, live AWS request, clinical decision or fresh service execution occurs on this page." source="/evidence/claim-redelivery.json" sourceLabel="Inspect the recorded scope and source" recordedAt={capture.capturedAt}/></div><CaseDiscussion name="claim-twice" />
      <div className="ri-related"><Link href="/engineering/release-intelligence#policy">Release Intelligence · How release checks handle missing evidence →</Link></div><NextProject current="healthcare" />
    </main>
  );
}
