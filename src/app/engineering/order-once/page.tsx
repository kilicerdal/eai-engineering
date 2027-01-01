import CaseReport, {CaseCheck} from "@/components/engineering/CaseReport";
import { CheckoutGears } from "../projects/StudyPlates";
import CasePath from "./CasePath";
import ProjectMasthead from "@/components/ProjectMasthead";
import NextProject from "../NextProject";
import ProjectCover from "@/components/engineering/ProjectCover";
import EvidenceReceipt from "@/components/EvidenceReceipt";
import CaseRouteMap from "@/components/engineering/CaseRouteMap";
import "../main-showcase.css";
import CaseDiscussion from "@/components/engineering/CaseDiscussion";
import type { Metadata } from "next";
import Link from "next/link";
import RetryExplorer from "@/components/engineering/RetryExplorer";
import CheckoutOutcomes from "@/components/engineering/CheckoutOutcomes";
import checkoutCapture from "../../../../public/evidence/checkout-scenarios.json";
import recorded from "../../../../public/evidence/order-once.json";
import {
  storySources,
  summarizeOrderOnce,
  type OrderOnceCapture,
} from "@/lib/engineering-story";
import "./story.css";
import "./retry-details.css";

const capture: OrderOnceCapture = recorded;
const summary = summarizeOrderOnce(capture);
const sources = storySources(capture.source.commit);
export const metadata: Metadata = {
  twitter: {card:"summary_large_image",title:'One order. Two requests. Inspect the engineering.',description:"Recorded synthetic engineering evidence and source you can inspect.",images:["/images/engineering/order-once-share.png"]},
  title: "The order that should happen only once | eAI Engineering",
  description:
    "Predict a checkout retry, compare a protected implementation with an injected duplicate-order defect, and inspect recorded PostgreSQL evidence and pinned source code.",
  alternates: {
    canonical: "https://www.eai.engineering/engineering/order-once",
  },
  openGraph: {
    title: "One order. Two requests. Inspect the engineering.",
    description:
      "An interactive engineering case study by Erdal Kilic. Recorded local evidence, independent assertions, and source you can inspect.",
    url: "https://www.eai.engineering/engineering/order-once",
    type: "article",
    images: [
      {
        url: "https://www.eai.engineering/images/engineering/order-once-share.png",
        width: 1200,
        height: 630,
        alt: "eAI engineering case study: one order, two requests",
      },
    ],
  },
};

export default function OrderOncePage() {
  return (
    <main className="failure-story" id="story-top">
      <a className="failure-skip" href="#predict">
        Skip to the interactive case study
      </a>
      <ProjectMasthead />
      <header className="failure-header">
        <Link href="/" className="failure-brand" aria-label="eAI Intelligence Engineered home">
          eAI <span>Intelligence Engineered</span>
        </Link>
        <nav aria-label="Case study navigation">
          <a href="#predict">The retry</a>
          <a href="#evidence">The evidence</a>
          <a href="#decisions">The decision</a>
          <a href="#source">The code</a>
        </nav>
        <Link className="failure-header-back" href="/engineering/projects">Projects →</Link>
      </header>
      <ProjectCover plate="playwright"><h1>
            The order that should happen <em>only once.</em>
          </h1></ProjectCover>
      <CasePath study="checkout" />
      <RetryExplorer capture={capture}><CheckoutGears /></RetryExplorer>
      <details className="retry-notes" id="brief">
        <summary>The 60-second brief</summary>
      <div className="failure-provenance" aria-label="Evidence scope">
        <span>
          <i aria-hidden="true" />
          Recorded local execution
        </span>
        <span>Authored regression journey</span>
        <span>Injected defect, separate schema</span>
        <span>No live AI or real payments</span>
      </div>
      <aside
        className="failure-brief"
        aria-labelledby="brief-heading"
      >
        <p className="failure-kicker">THE 60-SECOND BRIEF</p>
        <h2 id="brief-heading">Retries are a business rule.</h2>
        <p>
          When the checkout key and payload match, the server returns the existing order.
          With the defect switched on, a retry creates another order. The test checks
          both the HTTP status and the order ID. To prevent duplicates, the server
          must check the stored key inside the transaction.
        </p>
        <dl>
          <div>
            <dt>Healthy retry</dt>
            <dd>200 · same order</dd>
          </div>
          <div>
            <dt>Injected defect</dt>
            <dd>201 · different order</dd>
          </div>
          <div>
            <dt>Evidence</dt>
            <dd>Local PostgreSQL run</dd>
          </div>
        </dl>
      </aside>
      </details>
      <CaseRouteMap story="order-once" />
      <CheckoutOutcomes capture={checkoutCapture} />
      <section
        className="failure-evidence"
        id="evidence"
        aria-labelledby="evidence-heading"
      >
        <div className="failure-section-intro">
          <p className="failure-kicker">02 / INSPECT THE EVIDENCE</p>
          <h2 id="evidence-heading">The assertion tells the story.</h2>
          <p>
            These values come from a captured run of <code>J-REPLAY</code>.
            Switching the comparison above reveals this record; it does not
            execute tests on this website.
          </p>
        </div>
        <CaseReport title="J-REPLAY · Step 04" date={capture.generatedAt} revision={capture.source.commit} notes={[
          ["Expected", "The model expects a 200 response and the same order identity."],
          ["Observed", "The injected defect returned 201 with a different identity. The run stopped at this step."],
        ]}>
        <div className="failure-evidence-grid retry-json">
          <article data-point="0" className="failure-evidence-card">
            <div className="failure-card-heading">
              <span className="failure-kicker">EXPECTED ON RETRY</span>
              <span className="failure-badge">Independent model</span>
            </div>
            <h3>Reuse the original result</h3>
            <pre>{JSON.stringify(capture.divergence.expected, null, 2).split(/("sameOrder": \w+)/g).map((part, i) => i%2 ? <mark key={i}>{part}</mark> : part)}</pre>
            <p>
              The reference model derives expectations without importing
              application or store code.
            </p>
          </article>
          <article data-point="1" className="failure-evidence-card is-fault">
            <div className="failure-card-heading">
              <span className="failure-kicker">
                OBSERVED WITH INJECTED DEFECT
              </span>
              <span className="failure-badge">First divergence</span>
            </div>
            <h3>A different order was created</h3>
            <pre>{JSON.stringify(capture.divergence.actual, null, 2).split(/("sameOrder": \w+)/g).map((part, i) => i%2 ? <mark key={i}>{part}</mark> : part)}</pre>
            <p>
              Step {capture.divergence.index} · second checkout · the runner
              stops at the first mismatch.
            </p>
          </article>
        </div>
        </CaseReport>
        <CaseCheck example="checkout"/>
        <details className="failure-record" id="reproduction">
          <summary>Capture identity, full step record and reproduction</summary>
          <dl>
            <div>
              <dt>Captured</dt>
              <dd>
                <time dateTime={capture.generatedAt}>
                  {new Date(capture.generatedAt)
                    .toISOString()
                    .replace("T", " ")
                    .replace(/\.\d+Z$/, " UTC")}
                </time>
              </dd>
            </div>
            <div>
              <dt>Run ID</dt>
              <dd>
                <code>{capture.runId}</code>
              </dd>
            </div>
            <div>
              <dt>Journey hash</dt>
              <dd>
                <code>{capture.hash}</code>
              </dd>
            </div>
            <div>
              <dt>Source</dt>
              <dd>
                {capture.source.tag} · <code>{capture.source.commit}</code>
              </dd>
            </div>
            <div>
              <dt>Provenance</dt>
              <dd>Authored offline example · 0 model calls · PostgreSQL</dd>
            </div>
          </dl>
          <div role="region" aria-label="Recorded checkout steps">
            <table className="checkout-steps">
              <caption>
                Compare step {capture.divergence.index} in each run. A new ID on retry signals another order.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Check</th>
                  <th scope="col">Healthy control</th>
                  <th scope="col">Injected defect</th>
                </tr>
              </thead>
              {summary.control.map((step, i) => {
                const pair = [step, summary.faulty[i]];
                return <tbody key={step.index}>
                  <tr>
                    <th scope="rowgroup" colSpan={3}>
                      Step {step.index} · {i===0 ? "First checkout" : "Retry"}
                    </th>
                  </tr>
                  <tr>
                    <th scope="row">Expected HTTP</th>
                    {pair.map(({expected}, j)=><td key={j}>{expected.status}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Actual HTTP</th>
                    {pair.map(({actual,expected}, j)=>
                      <td key={j} data-diff={actual.status!==expected.status}>{actual.status}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Order ID</th>
                    {pair.map(({actual}, j)=>
                      <td key={j} data-diff={actual.sameOrder===false}>
                        {actual.sameOrder===undefined ? "Created" : actual.sameOrder ? "Same ID" : "New ID"}
                      </td>)}
                  </tr>
                </tbody>;
              })}
            </table>
          </div>
          <h3>Reproduce locally</h3>
          <pre>{`git clone ${capture.source.repository}.git
cd playwright-ai-automation
git checkout ${capture.source.tag}
npm ci
npm run db:local:start
`}<mark>{capture.reproduction}</mark></pre>
          <p>
            Requires Node.js 22+, installed PostgreSQL binaries and local
            project dependencies. Synthetic data only. No paid API or cloud
            deployment is required.
          </p>
        </details>
        <a
          className="case-download"
          href="/evidence/order-once.json"
          download="eai-order-once-evidence.json"
        >
          Download the complete safe JSON record{" "}
          <span aria-hidden="true">↓</span>
          <small>Healthy checkout and seeded fault · JSON · <time>{capture.generatedAt.slice(0,10)}</time></small>
        </a>
      </section>
      <section
        id="decisions"
        className="failure-decisions"
        aria-labelledby="decisions-heading"
      >
        <div className="failure-section-intro">
          <p className="failure-kicker">03 / UNDERSTAND THE DECISION</p>
          <h2 id="decisions-heading">Keep the promise on the server.</h2>
          <p>
            Disabling a button improves the interface. It cannot protect against
            a retry, a second tab, or two requests arriving together.
          </p>
        </div>
        <div className="failure-decision-list">
          <article>
            <span>01</span>
            <div>
              <h3>Scope the key to the customer</h3>
              <p>
                The stored key is unique within its customer. A matching key and
                payload return the existing order; a changed shipping payload
                conflicts. A second customer can independently use the same key.
              </p>
              <figure className="checkout-keys">
                <figcaption>Example · One key, two customers</figcaption>
                <dl>
                  <div>
                    <dt>Customer A <code>Key K</code></dt>
                    <dd>Same payload → Original order</dd>
                    <dd>Changed shipping → <strong>Conflict</strong></dd>
                  </div>
                  <div>
                    <dt>Customer B <code>Key K</code></dt>
                    <dd>First use → Independent order</dd>
                  </div>
                </dl>
              </figure>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Serialize the critical work</h3>
              <p>
                A customer row lock coordinates concurrent same-customer
                checkout. Inventory rows follow a stable lock order. The
                transaction creates the order, changes stock and clears the cart
                together.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Test the failure, not just the happy path</h3>
              <p>
                The separate reference model expects replay behavior. A curated
                fault deliberately creates a new order on replay. The mismatch
                exposes what a status-only or button-only check could miss.
              </p>
            </div>
          </article>
        </div>
        <div className="failure-limits">
          <h3>The tradeoff—and the boundary</h3>
          <p>
            Serializing checkout per customer simplifies correctness at the cost
            of same-customer concurrency. This guarantee is scoped to the stored
            order/key and this local database transaction. It is not a claim of
            exactly-once delivery across distributed systems.
          </p>
          <p>
            Payments are simulated. A real payment provider needs its own
            idempotency, reconciliation and failure handling. Multi-region
            behavior, production identity and load limits are outside this
            demonstration. The unclear response in the opening scenario is
            illustrative; this captured run tests request replay, not a dropped
            network response.
          </p>
        </div>
      </section>
      <section
        id="source"
        className="failure-sources"
        aria-labelledby="source-heading"
      >
        <div className="failure-section-intro">
          <p className="failure-kicker">04 / REVIEW THE WORK</p>
          <h2 id="source-heading">Follow the claim into the code.</h2>
          <p>
            Links are pinned to {capture.source.tag}, not a moving default
            branch.
          </p>
        </div>
        <div className="failure-source-grid">
          {sources.map((source) => (
            <a
              key={source.href}
              href={source.href}
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true">↗</span>
              <h3>{source.label}</h3>
              <p>{source.description}</p>
            </a>
          ))}
        </div>
      </section>
      <section
        className="failure-decisions"
        aria-labelledby="order-contribution-heading"
      >
        <p className="failure-kicker">THE ENGINEERING WORK</p>
        <h2 id="order-contribution-heading">
          What this project brings together.
        </h2>
        <p>
          The repository implements the commerce API, PostgreSQL store,
          independent journey model, test fixtures, controlled defects and local
          evidence runner. AI development assistance supported implementation;
          the runtime examples are authored and do not call a live model.
        </p>
        <p>
          The choices prioritize transactional consistency, isolated test data
          and inspectable assertions. Production adoption would add real
          identity, payment-provider coordination, operational controls and
          workload-specific validation.
        </p>
      </section>
      <section className="failure-related" aria-labelledby="related-heading">
        <p className="failure-kicker">THE PRINCIPLE TRAVELS</p>
        <h2 id="related-heading">
          A different domain. The same retry question.
        </h2>
        <p>
          The healthcare platform applies idempotency to claims ingestion with
          PostgreSQL and simulated queue services. Its replay contract differs:
          repeated matching claims return 201. The shared principle is durable
          deduplication—not identical status codes.
        </p>
        <div className="failure-actions">
          <Link
            className="failure-button is-primary"
            href="/engineering/claim-twice"
          >
            Follow the healthcare case →
          </Link>
          <a
            className="failure-button"
            href="https://github.com/kilicerdal/ai-healthcare-quality-platform"
            target="_blank"
            rel="noreferrer"
          >
            Inspect the healthcare project <span aria-hidden="true">↗</span>
          </a>
          <a
            className="failure-inline-link"
            href={`${capture.source.repository}/releases/tag/v5.0.0`}
            target="_blank"
            rel="noreferrer"
          >
            Explore the full local V5 showcase ↗
          </a>
        </div>
        <p className="failure-small">
          This page is a static evidence experience. It does not submit checkout
          requests, call an AI model or start cloud services.
        </p>
      </section>
      <div className="case-receipt-wrap">
        <p className="failure-kicker">WHAT THE RECORD SHOWS</p>
        <p className="case-takeaway">The retry needs the same order ID. A second successful response can conceal a duplicate.</p>
        <p className="case-limit">This synthetic checkout exposed the injected defect. A real payment integration still needs a separate check for a second charge.</p>
        <EvidenceReceipt kind="Historical checkout record" performed="Bundled healthy and seeded-fault observations. The record labels its origin authored-offline-example; inspect the full record and pinned source." notPerformed="Viewing this page does not rerun checkout, PostgreSQL, tests or an AI model." source="/evidence/order-once.json" sourceLabel="Inspect the original record" recordedAt={capture.generatedAt}/><Link href="/engineering/change-story">Follow one public capture change →</Link></div><CaseDiscussion name="order-once" />
      <NextProject current="playwright" />
    </main>
  );
}
