import { Fragment } from "react";
import {ReleaseSession} from "@/components/engineering/ReleaseSession";
import ProjectMasthead from "@/components/ProjectMasthead";
import NextProject from "../NextProject";
import Balance from "./Balance";
import ArchitectureTrace from "./ArchitectureTrace";
import Chapters from "./Chapters";
import ChapterPlate, { CaseDrawing } from "./ChapterPlate";
import Link from "next/link";
import ReleaseFeature from "@/components/engineering/ReleaseFeature";
import { publicPageMetadata } from "@/lib/public-metadata";
import {
  brief,
  demo,
  downloads,
  release,
  releasePath,
  repository,
  source,
  version,
} from "@/lib/release-intelligence";
import { Decision, Penny } from "./Review";
import "./release.css";
import "./imprint.css";
import "./ledger.css";

export const metadata = publicPageMetadata(
  releasePath,
  "Release Intelligence | Erdal Kilic · eAI",
  "Would you ship a Java change with two passing tests? Investigate a missing cent, review release evidence and inspect Erdal Kilic’s independent SDET project.",
  "/social/release-card",
);

// The source-only link audit recognizes single-quoted dynamic section IDs.
const chapters = [
  ['decision', 'The decision'],
  ['penny', 'The missing penny'],
  ['architecture', 'How it works'],
  ['policy', 'Beyond green tests'],
  ['cases', 'Six investigations'],
  ['ai', 'Can we trust AI?'],
  ['review', 'Why I held my release'],
  ['evidence', 'Verification record'],
  ['implementation', 'Engineering decisions'],
  ['explore', 'Explore the project'],
];
const stages = [
  [
    "Git change",
    "Rebate.java changes how ties round.",
    "Read the changed paths against a trusted base. A change to Rebate.java affects how much the customer receives. Inspect the revision that actually ran.",
    "evaluation/v12.11/rebate/candidate/Rebate.java",
  ],
  [
    "Customer promise",
    "REBATE-7 requires 11¢ on $1.05.",
    "REBATE-7 specifies a 10% rebate and half-up rounding. Derive the expected 11¢ from the written promise. Copying the candidate’s output would hide its defect.",
    "evaluation/v12.11/rebate/contract.json",
  ],
  [
    "Test policy",
    "The change requires the roundHalfUp test.",
    "A mapping identifies the required roundHalfUp test. If the mapping misses a dependency, a green result can still leave that change unexamined.",
    "evaluation/v12.11/rebate/policy.json",
  ],
  [
    "Execution",
    "JUnit compares the result with 11¢.",
    "The runner executes the selected suite. A method that prints the amount can appear in a report without verifying it. Inspect the actual Java assertion.",
    "evaluation/v15.0/rebate/RebateTest.java",
  ],
  [
    "Evidence check",
    "A missing or failing test blocks the change.",
    "The Python CLI compares required test identities with reported outcomes. A missing or failed required check blocks this example. Browser and database experiments supply separate supporting evidence.",
    "evaluation/v12.11/rebate.json",
  ],
  [
    "Human review",
    "The reviewer checks the revision and decides.",
    "Compare the report with the expected inventory, tested revision and source of the run. The reviewer decides whether the remaining uncertainty is acceptable.",
    "examples/consumer/README.md",
  ],
];
const cases = [
  [
    "Java · Rounding",
    "The missing penny",
    "Two passing tests bracket a half-cent tie. Change the purchase by one cent and the candidate underpays. Examine the first failing input, then repeat the sweep after repair.",
    "docs/REGRESSION129.md",
    "#penny",
    "Does the half-cent test fail on the candidate and pass on the repair?",
  ],
  [
    "Java · Pricing",
    "When the test was wrong too",
    "At exactly 500 grams the price jumped from $5 to $8. The changed test expected $8 too. Run the old suite against the new code to separate a policy change from an accidental overcharge.",
    "docs/JAVA14.md",
    demo + "#parcel",
    "What did the unchanged test expect at the 500 g boundary?",
  ],
  [
    "PostgreSQL · Concurrency",
    "Two refunds. One balance.",
    "Two channels read the same $100. Both approve refunds of $60 and $50. Checking the balance inside the update lets the first $60 commit and rejects the second request, leaving $40.",
    "docs/RACE14.md",
    demo + "#race",
    "Can the second refund spend funds the first already used?",
  ],
  [
    "WebKit · Input",
    "The vanishing payment",
    "I typed $333.33, but focus moved and the simulator kept $25. Replaying four faulty debits left $900. After correcting input focus, the faulty provider left $0.01. The safe provider charged once and left $666.67. No money moved.",
    "docs/FOCUS15.md",
    demo + "#payment-focus",
    "What amount reached the payment handler?",
  ],
  [
    "AI · Evaluation",
    "100% confident. Still wrong.",
    "A model saw the same wrong amount in the program and its test. Why did that agreement make the error harder to catch? Inspect the receipts behind the aggregate score.",
    "docs/AI144.md",
    "#ai",
    "Did an independent rule confirm the amount?",
  ],
  [
    "Project history · PR #9",
    "Why I held my own release",
    "One missing warning interrupted publication. Follow the distinction between a real hosted timeout and a focus defect reproduced later under controlled conditions.",
    "docs/RELEASE_REVIEW.md",
    "#review",
    "Which finding came from the hosted run, and which came from the replay?",
  ],
];
const timeline = [
  [
    "Candidate",
    "2,156 Python and 14 Java checks had passed. The remaining question was whether the interface could warn a reviewer about missing evidence.",
    repository + "/pull/9",
  ],
  [
    "Failure",
    "One of 701 Playwright checks timed out in WebKit while waiting for a missing-test warning. I held publication.",
    repository + "/actions/runs/52349970192",
  ],
  [
    "Uncertainty",
    "The trace establishes that the assertion timed out. It cannot tell us whether the input, navigation or rendering caused the failure.",
    source("evaluation/publication/intake.json"),
  ],
  [
    "Investigation",
    "In a controlled replay the intake heading could take focus just after the tester selected Repository. Losing the first edit changed what the review evaluated.",
    demo + "#release-review",
  ],
  [
    "Repair",
    "I moved focus to the persistent heading during navigation. The correction addresses a reproducible defect. The original timeout’s exact cause remains uncertain.",
    repository + "/commit/8ff9edc26960392ba44fd0403b6802712ba17e72",
  ],
  [
    "Verification",
    "Eight repetitions in each of Chromium, Firefox and WebKit passed. A separate queue check followed keyboard input through the URL and API response.",
    source("docs/RELEASE_REVIEW.md"),
  ],
  [
    "Publication",
    "The v15 main run recorded 2,871 passing executions. Recovery matched the release evidence. I kept that historical record separate from the later v16 comparison.",
    repository + "/actions/runs/52363411306",
  ],
];
const executionTotal = [
  "2,886",
  "Passing executions",
  "The complete run counts each browser project separately. Overlapping quick runs are excluded.",
  "comparison.md",
];
const executions = [
  [
    "2,168",
    "Python",
    "Includes checks of policy and evidence handling. Inspect the inventory to see what changed.",
    "comparison.md",
  ],
  [
    "14",
    "Java",
    "These are Java test executions. The separate cent sweep checks 10,001 inputs.",
    "comparison.md",
  ],
  [
    "8",
    "Playwright API",
    "Direct API checks are counted separately from browser journeys.",
    "comparison.md",
  ],
];
const browserExecutions = ["Chromium", "Firefox", "WebKit"].map((name) => [
    "232",
    name,
    "Executions in " + name + ". The same journey can run in several engines.",
    "comparison.md",
  ]);
function ExecutionStrip(){
  const values = [...executions, ...browserExecutions].map(([value])=>Number(value.replaceAll(',', '')));
  const total = values.reduce((sum,value)=>sum+value,0);
  const boundary = (index:number)=>values.slice(0,index).reduce((sum,value)=>sum+value,0)*100/total;
  return <div className="ri-strip" aria-hidden="true">
    <div>{values.map((value,index)=><span key={index} style={{flexGrow:value}}/>)}</div>
    {[1,2].map(i=><span key={i} style={{left:(boundary(i)+boundary(i+1))/2+'%'}}>
      {executions[i][1]} · {values[i]}
    </span>)}
  </div>;
}

const scope = [
  [
    "61",
    "Verification stages",
    "Stages organize the verification workflow. They do not count distinct defects.",
    "verification.json",
  ],
  [
    "508",
    "Dashboard accessibility views",
    "Views checked in the dashboard. Automated checks alone cannot establish accessibility for every visitor.",
    "comparison.md",
  ],
  [
    "294",
    "Offline accessibility views",
    "Views checked in the portable experience. These are separate from the dashboard views.",
    "comparison.md",
  ],
];

function Count({ record }: { record: string[] }) {
  const [n, label, body, file] = record;
  return (
    <details>
      <summary><b>{n}</b> {label}</summary>
      <p>{body}</p>
      <a href={source("evaluation/v16.0/" + file)}>View record ↗</a>
    </details>
  );
}

export default function ReleasePage() {
  return (
    <ReleaseSession><main className="ri-page" id="ri-top">
      <a className="ri-skip" href="#decision">
        Skip to the release challenge
      </a>
      <ProjectMasthead />
      <header className="edition-head">
        <Link href="/">eAI</Link><Link href="/engineering">Engineering</Link><Link href="/engineering/projects">Projects</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link><Link href="/study">dAI →</Link>
      </header>
      <ReleaseFeature cover />
      <Chapters chapters={chapters} paths={[
        [demo + "#one-minute", "Project tour · 1 minute ↗"],
        ["#interview", "Hiring teams · 2 minutes ↓"],
        ["#architecture", "Trace the architecture · 3 minutes ↓"],
        ["#implementation", "Engineering decisions · 3 minutes ↓"],
      ]} />
      {chapters.map(([id, title], i) => (
        <section
          className="ri-chapter"
          key={id}
          id={id}
          tabIndex={-1}
          aria-labelledby={id + "-title"}
        >
          <div className="ri-label">
            <span>Chapter <b>{String(i + 1).padStart(2, "0")}</b></span>
            <h2 id={id + "-title"}>{title}</h2>
            {id === "decision" && <p>Make five decisions, then download your review. Allow about five minutes. Your choices stay here until you reset or leave.</p>}
            {id === "architecture" && <p>Follow one Java change from the diff to the release decision. Open a stage to see its source.</p>}
            {id === "policy" && <p>A JUnit report shows which tests ran and what they reported. To see whether a test can detect the underpayment, keep the code fixed and change only the assertion.</p>}
            {id === "cases" && <p>Five controlled investigations and one account of shipping the project itself.</p>}
            {id === "ai" && <p>I withheld the answers for 120 synthetic receipts. On 20, the application and the test agreed on the same wrong bill.</p>}
            {id === "review" && <p>PR #9 · Release Intelligence v15. One WebKit timeout interrupted publication.</p>}
            {id === "evidence" && <p>{version} · The <a href={source("evaluation/v13.3/strength.json")}>recorded sweep ↗</a> found 500 mismatches in 10,001 synthetic prices and zero after repair. The counts below measure separate checks on the candidate.</p>}
            {id === "implementation" && <p>I built this independent SDET project, wrote the change-to-test policy checks, created controlled failures and investigated the review tool’s browser behavior.</p>}
            {id === "penny" && (
              <figure className="ri-tie">
                <figcaption>10% of $1.05 <b>10.5¢
                  <svg className="ri-split" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                    <defs><linearGradient id="half-penny" x2=".8" y2="1">
                      <stop stopColor="#98582c"/><stop offset=".4" stopColor="#ffe0a0"/><stop offset=".7" stopColor="#d38851"/><stop offset="1" stopColor="#935431"/>
                    </linearGradient></defs>
                    <path d="M22 4A20 20 0 0 0 22 44Z" fill="url(#half-penny)" stroke="#e9b780"/>
                    <path d="M26 4A20 20 0 0 1 26 44Z" fill="#132833" stroke="#dfac76" strokeDasharray="2 2"/>
                    <path d="M19 8A16.4 16.4 0 0 0 19 40ZM29 8A16.4 16.4 0 0 1 29 40Z" stroke="#875a37" fill="none"/>
                    <path d="M28 13l4-3m-4 9 8-6m-8 12 11-9m-11 15 13-11m-13 17 12-10m-8 12 6-5" stroke="#e8c79a" opacity=".65"/>
                  </svg>
                </b></figcaption>
                <div data-rule="even">Half even<b className="ri-fail">10¢</b>Candidate</div>
                <div data-rule="up">Half up<b className="ri-pass">11¢</b>Required</div>
              </figure>
            )}
            <ChapterPlate chapter={id}/>
          </div>
          <div className="ri-body">
            {id === "decision" && <Decision />}
            {id === "penny" && (
              <>
                <p>
                  The tests skipped $1.05. Try $1.15 next. Both rules round
                  11.5¢ to 12¢, so the defect disappears on alternating ties.
                </p>
                <Penny />
                <p>
                  <a href={source("docs/REGRESSION129.md")}>
                    Read the experiment ↗
                  </a>{" "}
                  ·{" "}
                  <a href={source("evaluation/v13.3/strength.json")}>
                    Recorded sweep ↗
                  </a>
                </p>
              </>
            )}
            {id === "architecture" && (
              <>
                <ArchitectureTrace stages={stages}/>
                <p>
                  <a href={source("showcase/release-architecture.svg")}>
                    View the complete system diagram ↗
                  </a>
                </p>
              </>
            )}
            {id === "policy" && (
              <>
                <h3>Missing or failing test</h3>
                <code className="ri-policy-outcome ri-fail">BLOCK <span>exit 1</span></code>
                <p>
                  The reviewer can hold the change
                  to request missing evidence. A failed assertion demonstrates a
                  violation of the promise.
                </p>
                <h3>After repair</h3>
                <code className="ri-policy-outcome ri-pass">MAPPED CHECKS PASSED <span>exit 3</span></code>
                <p>
                  All three checks
                  now pass. Confirm the source and revision of the run before
                  considering approval.
                </p>
                <a href={source("evaluation/v12.11/rebate.json")}>
                  Inspect the CLI outcomes ↗
                </a>
              </>
            )}
            {id === "cases" && (
              <>
                {cases.map(([tag, name, body, file, url, check], index) => (
                  <Fragment key={name}>
                  {index===5 && <h3 id="release-note" tabIndex={-1} className="ri-history-title">Release note</h3>}
                  <details className={index===5 ? "ri-history-note" : "ri-investigation"}
                    name={index===5 ? undefined : "controlled-case"} data-lens={index}>
                    <summary>
                      {index!==5 && <CaseDrawing index={index}/>}
                      <small>
                        <span>0{index+1}</span>
                        <span>{tag.split(" · ")[0]}</span>
                        <span>{tag.split(" · ")[1]}</span>
                      </small>
                      <span>{name}</span>
                    </summary>
                    <p>{body}</p>
                    <p className="ri-check">{check}</p>
                    <a href={url}>Explore this case {url.startsWith("#") ? "↓" : "↗"}</a>{" "}
                    <a href={source(file)}>Read the evidence ↗</a>
                  </details>
                  </Fragment>
                ))}
              </>
            )}
            {id === "ai" && (
              <>
                <div className="ri-accuracy">
                <table>
                  <caption>Recorded study · Correct decisions on 120 receipts</caption>
                  <tbody>
                    {[
                      ["Accept matching amounts", "100"],
                      ["Qwen 3.5 27B · 85%", "102"],
                      ["Independent implementation of the rules", "120"],
                    ].map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row">{k}</th>
                        <td>
                          {v==="102" && <span className="ri-receipt-difference">
                            2 more correct<span aria-hidden="true"/>
                          </span>}
                          <meter min={0} max={120} value={Number(v)} aria-label={k}/>{v} / 120
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <figure>
                  <figcaption>Qwen accepted <b>18 of 20</b> shared errors</figcaption>
                  <div aria-hidden="true">
                    {Array.from({length: 20}, (_, i) => <i key={i}/>)}
                  </div>
                  18 accepted · 2 caught
                </figure>
                </div>
                <p>
                  Qwen reported 100% confidence on each of those 18 approvals.
                  It caught all 40 cases where just one amount was wrong.
                  These findings apply to this exercise, model and prompt.
                </p>
                <a href={source("docs/AI144.md")}>Inspect the study ↗</a> ·{" "}
                <a href={demo + "#model-study"}>Replay a false pass ↗</a> ·{" "}
                <Link href="/engineering/agent-reliability-lab">
                  AI Agent Reliability Lab →
                </Link>
              </>
            )}
            {id === "review" && (
              <>
                <ol>
                  {timeline.map(([name, body, url]) => (
                    <li key={name} data-stage={name}>
                      <details>
                        <summary>{name}</summary>
                        <p>{body}</p>
                        {name==="Verification" && (
                          <div className="ri-key-path" aria-hidden="true">
                            <span><kbd>Key</kbd> Input</span><i>→</i><span>URL</span><i>→</i><span>API response</span>
                          </div>
                        )}
                        <a href={url}>Inspect this step ↗</a>
                      </details>
                    </li>
                  ))}
                </ol>
                <a href={downloads + "-publication.pdf"}>
                  Download the two-page review · PDF ↓
                </a>
              </>
            )}
            {id === "evidence" && (
              <>
                <div className="ri-total"><Count record={executionTotal}/></div>
                <ExecutionStrip/>
                <h3 id="executions" tabIndex={-1}>Execution breakdown</h3>
                <div className="ri-counts">
                  <div>{executions.map(record => <Count key={record[1]} record={record}/>)}</div>
                  <div className="ri-engines">
                    <svg aria-hidden="true" width="16" preserveAspectRatio="none" viewBox="0 0 16 100">
                      <path d="M15 1Q8 1 8 7V44Q8 50 1 50Q8 50 8 56V93Q8 99 15 99" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke"/>
                    </svg>
                    {browserExecutions.map(record => <Count key={record[1]} record={record}/>)}
                  </div>
                </div>
                <h3 id="verification-scope" tabIndex={-1}>Verification scope</h3>
                <p>Read these counts separately. A stage can contain many executions. Accessibility views describe screens inspected.</p>
                <div className="ri-counts ri-scope-counts">
                  {scope.map(record => <Count key={record[1]} record={record}/>)}
                </div>
                <p>
                  <a href={source("evaluation/v16.0/comparison.md")}>
                    Compare v15 with v16 ↗
                  </a>{" "}
                  ·{" "}
                  <a href={repository + "/actions/workflows/evidence.yml"}>
                    Check recent runs ↗
                  </a>
                </p>
              </>
            )}
            {id === "implementation" && (
              <>
                <h3 id="expected-results" tabIndex={-1}>Keep expected results independent</h3>
                <p>
                  Java and JUnit exercise the candidate. A separate calculation
                  uses the written rule. Reusing the production rounding method
                  in the test could let one mistake pass on both sides.
                </p>
                <h3 id="affordability" tabIndex={-1}>Check affordability at the write</h3>
                <p>
                  The FastAPI backend runs controlled PostgreSQL
                  experiments. A preliminary read can become stale while a
                  transaction waits. Recheck the balance in the update.{" "}
                  <Link href="/engineering/settlementlab">
                    Compare SettlementLab →
                  </Link>
                </p>
                <h3 id="execution" tabIndex={-1}>Separate review from execution</h3>
                <p>
                  Next.js and TypeScript present the evidence. Playwright checks
                  the review flow across engines. The portable workshop uses
                  recorded observations so a visitor can inspect the result
                  without database access.
                </p>
                <details>
                  <summary>Adopt the GitHub Action</summary>
                  <p>
                    Version 16 splits the integration into two calls and
                    requires an expected inventory. Start with the example
                    repository and compare its eight local merges before
                    changing an existing pinned workflow.
                  </p>
                  <a href={source("examples/consumer/README.md")}>
                    Open the migration guide ↗
                  </a>
                </details>
                <details>
                  <summary>Scope and limitations</summary>
                  <p>
                    These are synthetic examples and independent project
                    records. The simulator cannot run your repository, verify a
                    production payment or authorize deployment. Mappings can
                    omit dependencies. An authentic passing report can still
                    describe a weak test.
                  </p>
                </details>
              </>
            )}
            {id === "explore" && (
              <>
                <h3 id="interview" tabIndex={-1}>The two-minute interview walkthrough</h3>
                <p>
                  <strong>0–30 seconds · The risk.</strong> Start with the two
                  passing prices. Ask which input exercises the rounding
                  promise.
                </p>
                <p>
                  <strong>30–75 seconds · The proof.</strong>{" "}
                  <a href="#penny">Try $1.05</a> and remove the assertion.
                  Explain why a report alone cannot demonstrate detection.
                </p>
                <p>
                  <strong>75–120 seconds · The decision.</strong>{" "}
                  <a href="#review">Walk through PR #9</a>. Distinguish what the
                  timeout established from what the replay reproduced.
                </p>
                <div className="ri-links">
                  {[
                    [brief, "One-page engineering brief · PDF ↓"],
                    [demo + "#case-review", "Full interactive workshop ↗"],
                    [repository, "Source code ↗"],
                    [release, version + " release and checksums ↗"],
                    [downloads + ".html", "Offline demonstration · HTML ↓"],
                    [downloads + "-launch.zip", "Offline kit · ZIP ↓"],
                    [repository + "/releases", "Release history ↗"],
                    [
                      "mailto:hello@eai.engineering?subject=Release%20Intelligence%20engineering%20discussion",
                      "Discuss release engineering",
                    ],
                  ].map(([href, label]) => (
                    <a key={href} href={href}>
                      {label}
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      ))}
      <section className="ri-conclusion" aria-label="Release conclusion">
        <div>
          <span className="ri-meta">Release judgment · REBATE-7</span>
          <h2>Would I ship it?</h2>
          <p>I would hold the candidate. At $1.05, two passing tests left a customer one penny short. The repaired code returns the full 11¢. Across 10,001 synthetic prices, the mismatches fell from 500 to zero.</p>
          <p>That puts the scale back in balance for this experiment. Before shipping, I would verify that the evidence belongs to the exact revision under review.</p>
          <a href="#evidence">Check the verification record ↑</a>
        </div>
        <div className="ri-verdict">
          <Balance restored/>
          <strong>11¢ owed　/　11¢ returned</strong>
          Repair at $1.05 · simulated
        </div>
      </section>
      <NextProject current="release-intelligence" />
    </main></ReleaseSession>
  );
}
