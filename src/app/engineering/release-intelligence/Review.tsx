"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { useReleaseReveal } from "@/components/engineering/ReleaseSession";
import { rebate, mismatches } from "@/lib/rebate";
import { source } from "@/lib/release-intelligence";

const rounds = [
  {
    title: "The green build",
    prompt:
      "Both tests passed. A release manager is waiting for your recommendation.",
    choices: [
      "Approve release",
      "Hold for investigation",
      "Request another test",
    ],
    advice: [
      "Approval assumes the two examples cover every rounding rule. The price between them changes the outcome.",
      "A hold gives you time to inspect the half-cent rule. Name the missing input so the developer can act.",
      "Ask for a purchase of $1.05. It lands exactly halfway between 10¢ and 11¢.",
    ],
    finding:
      "At $1.05 the candidate returns 10¢. The contract requires 11¢. The CLI blocks the missing required test. Across 10,001 synthetic prices, 500 rebates fell a penny short.",
  },
  {
    title: "The third green test",
    prompt:
      "A developer runs the new input and prints 10¢. JUnit now reports three passes. Is this enough?",
    choices: ["Accept the log", "Require an assertion"],
    advice: [
      "Printing a value cannot fail this test when the amount is wrong.",
      "An assertion turns the promise into a check that can fail.",
    ],
    finding:
      "Adding assertEquals(11, actual) fails on the same code. This is a controlled JUnit experiment.",
  },
  {
    title: "The independent check",
    prompt:
      "The developer suggests changing the expected amount to 10¢ so it matches the program. Which source sets the expectation?",
    choices: ["The current output", "The written rebate rule"],
    advice: [
      "Using the implementation as its own reference reproduces its errors.",
      "The written promise supplies an independent reference.",
    ],
    finding:
      "10% of 105¢ is 10.5¢. Under REBATE-7, a tie rounds up. The required amount stays at 11¢.",
  },
  {
    title: "The repair",
    prompt:
      "The repair returns 11¢ at $1.05. What would give you stronger evidence about the rest of the price range?",
    choices: ["Repeat $1.05", "Check every cent through $100"],
    advice: [
      "Repeating one input checks consistency at that input alone.",
      "A bounded sweep can test every value in this range against the rule.",
    ],
    finding:
      "The recorded sweep found 500 mismatches before the repair and zero after it. Larger amounts remain outside this experiment.",
  },
  {
    title: "The handoff",
    prompt:
      "The repaired suite passes. The command line reports MAPPED CHECKS PASSED. Who makes the final decision?",
    choices: [
      "Automatically deploy",
      "Review the tested revision and evidence",
    ],
    advice: [
      "This result covers the mapped checks. It cannot authorize a deployment.",
      "Confirm who produced the evidence, which revision ran and what remained outside scope.",
    ],
    finding:
      "The CLI returns exit 3 for this outcome. The release owner still decides whether to proceed.",
  },
];
export function Decision() {
  const reveal = useReleaseReveal();
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const restoreFocus = useRef(false);
  useLayoutEffect(() => {
    // Wait for the question and its choices to replace the previous round.
    if (!restoreFocus.current) return;
    restoreFocus.current = false;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [step, answers]);
  const r = rounds[step],
    answer = answers[step];
  const recommendation = "Hold the candidate.";
  const handoff = "Refer the repair to the release owner for review. The original change returned 10¢ of the 11¢ owed at $1.05.";
  const scope = "The synthetic sweep covers 0¢ through $100 in one-cent steps. Verify the tested revision and evidence source before any approval. Prices above $100 and production payments remain outside this exercise.";
  const report = [
    "Release Intelligence · REBATE-7 · Synthetic decision exercise",
    "Local simulation. No release was authorized.",
    "Independent recommendation", recommendation, handoff, scope,
    ...answers.map((a, i) =>
      [
        rounds[i].title,
        "Your decision — " + rounds[i].choices[a],
        rounds[i].advice[a],
        rounds[i].finding,
      ].join("\n"),
    ),
    source("docs/REGRESSION129.md"),
  ].join("\n\n");
  return (
    <div className="ri-panel" data-repaired={answers.length>=4 || undefined}>
      <div className="ri-meta ri-request">
        <span><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="5" cy="4" r="2"/><circle cx="5" cy="16" r="2"/><circle cx="15" cy="16" r="2"/>
          <path d="M5 6v8m10 0V7q0-3-3-3h-2m3-3-3 3 3 3"/>
        </svg>Simulated pull request · REBATE-7</span>
        <span>Decision {step + 1} of 5</span>
      </div>
      <h3 ref={heading} tabIndex={-1} aria-describedby="ri-prompt">{r.title}</h3>
      {step === 0 && (
        <>
          <p>
            A shop owes customers a 10% rebate. Half cents round up. The
            developer has replaced integer arithmetic with decimal rounding.
          </p>
          <table>
            <caption>
              Candidate build · 2 of 2 tests passed
              {answer !== undefined && <span>The original tests skipped $1.05. This review adds the middle row.</span>}
            </caption>
            <thead>
              <tr>
                {["Price", "Expected", "Actual", "Result"].map((t) => (
                  <th key={t} scope="col">{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">$1.04</th>
                <td>10¢</td>
                <td>10¢</td>
                <td className="ri-pass">Pass</td>
              </tr>
              {answer === undefined ? (
                <tr aria-hidden="true"><td colSpan={4}>&nbsp;</td></tr>
              ) : (
                <tr className="ri-inserted">
                  <th scope="row">$1.05</th>
                  <td className="ri-pass">11¢</td>
                  <td className="ri-fail">10¢</td>
                  <td className="ri-fail">Missed</td>
                </tr>
              )}
              <tr>
                <th scope="row">$1.06</th>
                <td>11¢</td>
                <td>11¢</td>
                <td className="ri-pass">Pass</td>
              </tr>
            </tbody>
          </table>
        </>
      )}
      <p id="ri-prompt">{r.prompt}</p>
      <div className="ri-buttons">
        {r.choices.map((choice, i) => (
          <button
            key={choice}
            aria-pressed={answer === i}
            onClick={() => { reveal(true); setAnswers([...answers.slice(0, step), i]); }}
          >
            {choice}
          </button>
        ))}
      </div>
      <div role="status">
        {answer !== undefined && (
          <>
            <p>{r.advice[answer]}</p>
            <p>
              <strong>{r.finding}</strong>
            </p>
          </>
        )}
      </div>
      {answer !== undefined && (
        <div className="ri-buttons">
          {step < 4 ? (
            <button
              className="ri-primary"
              onClick={() => {
                restoreFocus.current = true;
                setStep(step + 1);
              }}
            >
              Next decision →
            </button>
          ) : (
            <>
              <details className="decision-paper" open>
                <summary>Read my decision report</summary>
                <div className="ri-docket">
                  <div>
                    <small>REBATE-7　/　Independent recommendation</small>
                    <h3>{recommendation}</h3>
                  </div>
                  <svg viewBox="0 0 180 170" aria-hidden="true" fill="none" stroke="currentColor">
                    <circle cx="90" cy="85" r="82" strokeWidth="3"/>
                    <circle cx="90" cy="85" r="76" strokeWidth="6" strokeDasharray="1 4"/>
                    <path strokeWidth="3" d="M90 21V126M64 140L90 126 116 140ZM38 52L90 39 142 52M38 52L16 104H60ZM142 52L120 104H164Z"/>
                    <circle cx="90" cy="39" r="8" strokeWidth="4"/>
                    <path fill="currentColor" d="M16 104Q38 135 60 104ZM120 104Q142 135 164 104Z"/>
                  </svg>
                  <span aria-hidden="true">HOLD</span>
                </div>
                <p className="ri-scope">Simulated review · No release authorized</p>
                <p>{handoff}</p>
                <dl>
                  <div><dt>Your opening call</dt><dd>{rounds[0].choices[answers[0]]}</dd></div>
                  <div><dt>Your final call</dt><dd>{rounds[4].choices[answers[4]]}</dd></div>
                </dl>
                <section>
                  <h4>Evidence and limits</h4>
                  <p>The repair cleared all 500 mismatches in 10,001 prices. {scope}</p>
                </section>
                <h4>Your review, step by step</h4>
                {answers.map((a,i)=><section key={i}>
                  <small>0{i+1} / {rounds[i].title}</small>
                  <p><strong>{rounds[i].choices[a]}</strong></p>
                  <p>{rounds[i].advice[a]} {rounds[i].finding}</p>
                </section>)}
                <button onClick={()=>window.print()}>Print report</button>
              </details>
              <a
                download="release-review.txt"
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(report)
                }
              >
                Download my decision report · TXT ↓
              </a>
              <a href="#penny">Inspect the code ↓</a>
            </>
          )}
        </div>
      )}
      {answers.length > 0 && (
        <button
          className="ri-reset"
          onClick={() => {
            restoreFocus.current = true;
            setStep(0);
            setAnswers([]);
            reveal(false);
          }}
        >
          Start over
        </button>
      )}
    </div>
  );
}

const revisions = ["Original", "Candidate", "Repair"];
const rounding = [
  "Adding five before integer division rounds every half cent up.",
  "HALF_EVEN rounds ties to the nearest even cent, so 10.5¢ becomes 10¢.",
  "HALF_UP rounds every tie up, so 10.5¢ becomes 11¢.",
];
const sweep = revisions.map((_, i) => mismatches(i));
const total = 10_001; // Every integer price in cents, including both endpoints.
function PriceSweep({revision}: {revision:number}) {
  return (
    <figure className="ri-map">
      <figcaption>Mismatch rate · $0.00 to $100.00 in one-cent steps</figcaption>
      {[1,2].map(i=>{
        const count = sweep[i].length;
        const percent = 100 * count / total;
        return <div key={i} data-active={i===revision}>
          <span>{revisions[i]}</span>
          <strong className={count?"ri-fail":"ri-pass"}>
            {count} / {total.toLocaleString("en-US")} · {count ? "≈ "+percent.toFixed(1) : "0"}%
          </strong>
          <div aria-hidden="true" data-zero={count===0 || undefined}><i style={{width:percent+"%"}}/></div>
        </div>;
      })}
    </figure>
  );
}
export function Penny() {
  const [rev, setRev] = useState(1),
    [assert, setAssert] = useState(true),
    [price, setPrice] = useState(105);
  const result = rebate(price, rev),
    expected = Math.round(price / 10);
  const misses = sweep[rev];
  return (
    <div className="ri-panel">
      <div className="ri-meta">Browser simulation · Java sources below</div>
      <div className="ri-buttons ri-drawings">
        {revisions.map((label, i) => (
          <button
            aria-pressed={rev === i}
            onClick={() => setRev(i)}
            key={label}
          >
            <span aria-hidden="true">0{i+1}</span>{label}
          </button>
        ))}
      </div>
      <pre className="ri-revision">
        <code>{rev === 0 ? (
          <>return (int) (<mark>(paid + 5L) / 10</mark>);</>
        ) : (
          <>{"return BigDecimal.valueOf(paid, 1)\n  .setScale(0, "}<mark data-rule={rev===1?"even":"up"}>RoundingMode.{rev === 1 ? "HALF_EVEN" : "HALF_UP"}</mark>{")\n  .intValueExact();"}</>
        )}</code>
      </pre>
      <p>{rounding[rev]}</p>
      <a
        href={source(
          "evaluation/v12.11/rebate/" +
            ["baseline", "candidate", "repair"][rev] +
            "/Rebate.java",
        )}
      >
        Read this Java revision ↗
      </a>
      <label>
        Purchase <strong>${(price / 100).toFixed(2)}</strong>
        <input
          type="range"
          min="0"
          max={total - 1}
          value={price}
          aria-valuetext={"$" + (price / 100).toFixed(2)}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </label>
      <div className="ri-price-scale" aria-hidden="true"><span>$0</span><span>$50</span><span>$100</span></div>
      <div className="ri-examples" role="group" aria-label="Example purchase prices">
        <span>Examples</span>
        <div className="ri-buttons">
        {[104, 105, 106, 115].map((c) => (
          <button
            key={c}
            aria-pressed={price === c}
            onClick={() => setPrice(c)}
          >
            ${(c / 100).toFixed(2)}
          </button>
        ))}
        </div>
      </div>
      <div className="ri-rounding" role="status" aria-atomic="true">
        <span>Exact rebate <b>{(price / 10).toFixed(1)}¢</b></span>
        <span>Required <b>{expected}¢</b></span>
        <span>Returned <b className={expected === result ? "ri-pass" : "ri-fail"}>{result}¢</b></span>
        <span className={expected === result ? "ri-pass" : "ri-fail"}>
          {expected === result ? "Match" : "Underpaid by "+(expected-result)+"¢"}
        </span>
      </div>
      <button className="ri-reset" type="button" onClick={() => {
        setPrice(105);
        setRev(1);
        setAssert(true);
      }}>Reset simulation</button>
      <h3 id="sweep" tabIndex={-1} aria-live="polite">{misses.length} mismatches in 10,001 prices · {revisions[rev]}</h3>
      <PriceSweep revision={rev}/>
      <p>
        The candidate misses prices
        from $0.05 to $99.85 at 20¢ intervals. The original and repair agree
        with the rule throughout this range.
      </p>
      <details open>
        <summary>Why the assertion matters</summary>
        <p>
          Keep the $1.05 input fixed. Printing the output leaves the suite
          green, even with the defect. Restore the assertion to compare it with
          the contract.
        </p>
        <div className="ri-test-code">
          <div><span>Input</span><code>int actual = Rebate.cents(105);</code></div>
          <div><span>Records</span><code>System.out.println(&quot;RI_OBSERVED=&quot; + actual);</code></div>
          <div data-omitted={!assert}><span>Checks</span>
            {assert ? <code>assertEquals(11, actual);</code> : <span aria-hidden="true" />}
          </div>
        </div>
        <div className="ri-test-outcomes" role="group" aria-label="Test outcomes">
          <span>Test 1 passed</span><span>Test 2 passed</span>
          <span data-outcome={!assert ? "open" : rev===1 ? "fail" : "pass"}>
            {!assert ? "No assertion" : rev===1 ? "Tie failed" : "Tie passed"}
          </span>
        </div>
        <button className="assertion-toggle" onClick={() => setAssert(!assert)}>
          {assert ? "Remove" : "Restore"} assertion
        </button>
        <p role="status">
          {assert && rev === 1
            ? "2 of 3 passed. Expected 11¢, got 10¢."
            : assert
              ? "3 of 3 passed. The tie returned 11¢."
              : "3 of 3 passed. The tie result was never checked."}
        </p>
        <a href={source("evaluation/v15.0/rebate/RebateTest.java")}>
          Inspect the JUnit suite ↗
        </a>
      </details>
    </div>
  );
}
