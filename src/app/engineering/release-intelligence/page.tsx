import NextProject from "../NextProject";
import StageIcon from "@/components/engineering/StageIcon";
import Chapters from "./Chapters";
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
    "Read the changed paths against a trusted base. A change to Rebate.java affects how much the customer receives. Inspect the revision that actually ran.",
    "evaluation/v12.11/rebate/candidate/Rebate.java",
  ],
  [
    "Customer promise",
    "REBATE-7 specifies a 10% rebate and half-up rounding. Derive the expected 11¢ from the written promise. Copying the candidate’s output would hide its defect.",
    "evaluation/v12.11/rebate/contract.json",
  ],
  [
    "Test policy",
    "A mapping identifies the required roundHalfUp test. If the mapping misses a dependency, a green result can still leave that change unexamined.",
    "evaluation/v12.11/rebate/policy.json",
  ],
  [
    "Execution",
    "The runner executes the selected suite. A method that prints the amount can appear in a report without verifying it. Inspect the actual Java assertion.",
    "evaluation/v15.0/rebate/RebateTest.java",
  ],
  [
    "Evidence check",
    "The Python CLI compares required test identities with reported outcomes. A missing or failed required check blocks this example. Browser and database experiments supply separate supporting evidence.",
    "evaluation/v12.11/rebate.json",
  ],
  [
    "Human review",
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
  ],
  [
    "Java · Pricing",
    "When the test was wrong too",
    "At exactly 500 grams the price jumped from $5 to $8. The changed test expected $8 too. Run the old suite against the new code to separate a policy change from an accidental overcharge.",
    "docs/JAVA14.md",
    demo + "#parcel",
  ],
  [
    "PostgreSQL · Concurrency",
    "Two refunds. One balance.",
    "Two channels read the same $100. Both approve refunds of $60 and $50. Checking the balance inside the update lets the first $60 commit and rejects the second request, leaving $40.",
    "docs/RACE14.md",
    demo + "#race",
  ],
  [
    "WebKit · Input",
    "The vanishing payment",
    "I typed $333.33, but focus moved and the simulator kept $25. Replaying four faulty debits left $900. After correcting input focus, the faulty provider left $0.01. The safe provider charged once and left $666.67. No money moved.",
    "docs/FOCUS15.md",
    demo + "#payment-focus",
  ],
  [
    "AI · Evaluation",
    "100% confident. Still wrong.",
    "A model saw the same wrong amount in the program and its test. Why did that agreement make the error harder to catch? Inspect the receipts behind the aggregate score.",
    "docs/AI144.md",
    "#ai",
  ],
  [
    "Project history · PR #9",
    "Why I held my own release",
    "One missing warning interrupted publication. Follow the distinction between a real hosted timeout and a focus defect reproduced later under controlled conditions.",
    "docs/RELEASE_REVIEW.md",
    "#review",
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
const counts = [
  [
    "2,886",
    "Passing executions",
    "The complete run counts each browser project separately. Overlapping quick runs are excluded.",
    "comparison.md",
  ],
  [
    "61",
    "Verification stages",
    "Stages organize the verification workflow. They do not count distinct defects.",
    "verification.json",
  ],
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
  ...["Chromium", "Firefox", "WebKit"].map((name) => [
    "232",
    name,
    "Executions in " + name + ". The same journey can run in several engines.",
    "comparison.md",
  ]),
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
export default function ReleasePage() {
  return (
    <main className="ri-page" id="ri-top">
      <a className="ri-skip" href="#decision">
        Skip to the release challenge
      </a>
      <header className="edition-head">
        <Link href="/">eAI</Link><Link href="/engineering">Engineering</Link><Link href="/engineering/projects">Projects</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link><Link href="/study">dAI ↗</Link>
      </header>
      <ReleaseFeature cover />
      <Chapters chapters={chapters}/>
      <div className="ri-paths"><a href="#architecture">See the architecture ↓</a>
        <a href={demo + "#one-minute"}>60-second tour ↗</a>
        <a href="#interview">Hiring teams · 2 minutes</a>
        <a href="#decision">Release challenge · 5 minutes</a>
        <a href="#implementation">For engineers</a>
      </div>
      {chapters.map(([id, title], i) => (
        <section
          className="ri-chapter"
          key={id}
          id={id}
          tabIndex={-1}
          aria-labelledby={id + "-title"}
        >
          <div className="ri-label">
            <span>Chapter {String(i + 1).padStart(2, "0")}</span>
            <h2 id={id + "-title"}>{title}</h2>
            <a href="#ri-top">Back to top ↑</a>
          </div>
          <div className="ri-body">
            {id === "decision" && (
              <>
                <p>
                  Act as the release reviewer. Make five decisions about a
                  synthetic customer case and download your reasoning. Your
                  choices stay on this page until you leave or reset.
                </p>
                <Decision />
              </>
            )}
            {id === "penny" && (
              <>
                <p>
                  The two passing examples sit on either side of the only price
                  that tests a tie in that interval. Explore the same arithmetic
                  locally, then check the recorded Java experiment.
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
                <p>
                  Follow one change from a file in Git to the person making the
                  release decision. Open each step to inspect its evidence.
                </p>
                <div className="ri-flow">
                  {stages.map(([name, copy, file], n) => (
                    <details key={name}>
                      <summary>
                        <StageIcon label={name}/><span>0{n + 1}</span> {name}
                      </summary>
                      <p>{copy}</p>
                      <a href={source(file)}>Inspect the artifact ↗</a>
                    </details>
                  ))}
                </div>
                <p>
                  <a href={source("showcase/release-architecture.svg")}>
                    View the complete system diagram ↗
                  </a>
                </p>
              </>
            )}
            {id === "policy" && (
              <>
                <p>
                  A JUnit report answers which tests ran and what they reported.
                  To learn whether the tests could catch this particular
                  underpayment, keep the code fixed and change just the
                  assertion.
                </p>
                <h3>Missing or failing test</h3>
                <p>
                  <code>BLOCK · exit 1</code> The reviewer can hold the change
                  to request missing evidence. A failed assertion demonstrates a
                  violation of the promise.
                </p>
                <h3>After repair</h3>
                <p>
                  <code>MAPPED CHECKS PASSED · exit 3</code> All three checks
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
                <p>
                  Five controlled investigations and one account of shipping the
                  project itself. Choose an investigation to see the mechanism
                  and supporting record.
                </p>
                {cases.map(([tag, name, body, file, url]) => (
                  <details key={name}>
                    <summary>
                      <small>{tag}</small>
                      {name}
                    </summary>
                    <p>{body}</p>
                    <a href={url}>Explore this case →</a> ·{" "}
                    <a href={source(file)}>Read the evidence ↗</a>
                  </details>
                ))}
              </>
            )}
            {id === "ai" && (
              <>
                <p>
                  When an application and a test agree on the wrong bill, a
                  reviewer needs a third way to calculate the amount. I withheld
                  the answers for 120 synthetic receipts and compared three
                  approaches.
                </p>
                <table>
                  <caption>Correct decisions · 120 receipts</caption>
                  <tbody>
                    {[
                      ["Accept matching amounts", "100"],
                      ["Qwen 3.5 27B", "102"],
                      ["Independent implementation of the rules", "120"],
                    ].map(([k, v]) => (
                      <tr key={k}>
                        <th>{k}</th>
                        <td><meter min={0} max={120} value={Number(v)} aria-label={k}/>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <blockquote>
                  Qwen approved 18 of 20 shared errors. It reported 100%
                  confidence on each of those 18 approvals.
                </blockquote>
                <p>
                  The model caught all 40 cases where only one amount was wrong.
                  Its overall accuracy of 85% concealed the weakness on shared
                  errors. This finding concerns one exercise with a particular
                  model and prompt. It cannot rank AI systems.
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
                <p>
                  PR #9 · Release Intelligence v15. This is the history of my
                  own release. Select a step to follow the decisions I made from
                  the first failure to publication.
                </p>
                <ol>
                  {timeline.map(([name, body, url]) => (
                    <li key={name}>
                      <details>
                        <summary>{name}</summary>
                        <p>{body}</p>
                        <a href={url}>Inspect this step ↗</a>
                      </details>
                    </li>
                  ))}
                </ol>
                <a href={downloads + "-publication.pdf"}>
                  Download the two-page review ↓
                </a>
              </>
            )}
            {id === "evidence" && (
              <>
                <p>
                  {version} · Recorded candidate snapshot. The project’s
                  comparison counts executions across environments. These
                  figures describe that run, independent of the current status
                  of the repository.
                </p>
                <div className="ri-counts">
                  {counts.map(([n, k, body, file]) => (
                    <details key={k}>
                      <summary>
                        <b>{n}</b>
                        {k}
                      </summary>
                      <p>{body}</p>
                      <a href={source("evaluation/v16.0/" + file)}>
                        View record ↗
                      </a>
                    </details>
                  ))}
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
                <p>
                  I built Release Intelligence as an independent SDET project. I
                  wrote the change-to-test policy checks, built controlled
                  failure cases, and investigated the browser behavior of the
                  review tool itself.
                </p>
                <h3>Keep expected results independent</h3>
                <p>
                  Java and JUnit exercise the candidate. A separate calculation
                  uses the written rule. Reusing the production rounding method
                  in the test could let one mistake pass on both sides.
                </p>
                <h3>Check affordability at the write</h3>
                <p>
                  The Python and FastAPI backend runs controlled PostgreSQL
                  experiments. A preliminary read can become stale while a
                  transaction waits. Recheck the balance in the update.{" "}
                  <Link href="/engineering/settlementlab">
                    Compare SettlementLab →
                  </Link>
                </p>
                <h3>Separate review from execution</h3>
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
                <h3 id="interview">The two-minute interview walkthrough</h3>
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
                    [brief, "One-page engineering brief ↓"],
                    [demo + "#case-review", "Full interactive workshop ↗"],
                    [repository, "Source code ↗"],
                    [release, version + " release and checksums ↗"],
                    [downloads + ".html", "Offline demonstration ↓"],
                    [downloads + "-launch.zip", "Offline kit ↓"],
                    [repository + "/releases", "Release history ↗"],
                    [
                      "mailto:hello@eai.engineering?subject=Release%20Intelligence%20engineering%20discussion",
                      "Discuss release engineering ↗",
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
      <aside className="ek-routes"><span>Continue investigating</span><Link href="/engineering/agent-reliability-lab">AI Agent Reliability Lab →</Link><a href={repository}>GitHub ↗</a></aside>
      <NextProject current="release-intelligence" />
      <footer>
        <Link href="/engineering/projects">All projects</Link>
        <Link href="/engineering/tour">Project tour</Link>
        <a href="#ri-top">Back to top ↑</a>
      </footer>
    </main>
  );
}
