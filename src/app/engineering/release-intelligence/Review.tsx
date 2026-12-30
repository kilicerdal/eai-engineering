"use client";
import { useState } from "react";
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
      "At $1.05 the candidate returns 10¢. The contract requires 11¢. The CLI blocks the missing required test.",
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
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const r = rounds[step],
    answer = answers[step];
  const report = [
    "Release Intelligence · REBATE-7 · Synthetic decision exercise",
    "Local simulation. No release was authorized.",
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
    <div className="ri-panel">
      <div className="ri-meta">
        Simulated pull request · REBATE-7 · Decision {step + 1} of 5
      </div>
      <h3>{r.title}</h3>
      {step === 0 && (
        <>
          <p>
            A shop owes customers a 10% rebate. Half cents round up. The
            developer has replaced integer arithmetic with decimal rounding.
          </p>
          <table>
            <caption>Candidate build · 2 of 2 tests passed</caption>
            <thead>
              <tr>
                {["Price", "Expected", "Actual", "Result"].map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {["$1.04", "$1.06"].map((p, i) => (
                <tr key={p}>
                  <th>{p}</th>
                  <td>{10 + i}¢</td>
                  <td>{10 + i}¢</td>
                  <td className="ri-pass">Pass</td>
                </tr>
              ))}
              {answer !== undefined && (
                <tr>
                  <th>$1.05</th>
                  <td>11¢</td>
                  <td>10¢</td>
                  <td className="ri-fail">Missed</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}
      <p>{r.prompt}</p>
      <div className="ri-buttons">
        {r.choices.map((choice, i) => (
          <button
            key={choice}
            aria-pressed={answer === i}
            onClick={() => setAnswers([...answers.slice(0, step), i])}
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
                setStep(step + 1);
                document.getElementById("decision")?.focus();
              }}
            >
              Next decision →
            </button>
          ) : (
            <>
              <details className="decision-paper"><summary>Read my decision report</summary>
              <h3>Release Intelligence · REBATE-7</h3>
              <p>Simulated review · No release authorized</p>
              {answers.map((a,i)=><section key={i}><h4>0{i+1} / {rounds[i].title}</h4><p><strong>{rounds[i].choices[a]}</strong></p><p>{rounds[i].advice[a]}</p><p>{rounds[i].finding}</p></section>)}
              <button onClick={()=>window.print()}>Print report</button></details>
              <a
                download="release-review.txt"
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(report)
                }
              >
                Download my decision report ↓
              </a>
              <a href="#penny">Inspect the code →</a>
            </>
          )}
        </div>
      )}
      {answers.length > 0 && (
        <button
          className="ri-reset"
          onClick={() => {
            setStep(0);
            setAnswers([]);
            document.getElementById("decision")?.focus();
          }}
        >
          Start over
        </button>
      )}
    </div>
  );
}

const revisions = ["Original", "Candidate", "Repair"];
const code = [
  "(int) ((paid + 5L) / 10)",
  "BigDecimal.valueOf(paid, 1)\n  .setScale(0, RoundingMode.HALF_EVEN)\n  .intValueExact()",
  "BigDecimal.valueOf(paid, 1)\n  .setScale(0, RoundingMode.HALF_UP)\n  .intValueExact()",
];
function rebate(cents: number, revision: number) {
  const whole = Math.floor(cents / 10);
  if (revision === 1 && cents % 10 === 5 && whole % 2 === 0) return whole;
  return Math.floor((cents + 5) / 10);
}
const sweep = revisions.map((_, i) =>
  Array.from({ length: 10001 }, (_, c) => c).filter(
    (c) => rebate(c, i) !== Math.round(c / 10),
  ),
);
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
      <div className="ri-buttons">
        {revisions.map((label, i) => (
          <button
            aria-pressed={rev === i}
            onClick={() => setRev(i)}
            key={label}
          >
            {label}
          </button>
        ))}
      </div>
      <pre>
        <code>return {code[rev]};</code>
      </pre>
      <a
        href={source(
          "evaluation/v12.11/rebate/" +
            ["baseline", "candidate", "repair"][rev] +
            "/Rebate.java",
        )}
      >
        Read this Java revision ↗
      </a>
      <p>
        The candidate chooses the nearest even cent at a tie. At 10.5¢ that
        means 10¢. At 11.5¢ it means 12¢, so the defect disappears on
        alternating ties.
      </p>
      <label>
        Purchase <strong>${(price / 100).toFixed(2)}</strong>
        <input
          type="range"
          min="0"
          max="10000"
          value={price}
          aria-valuetext={"$" + (price / 100).toFixed(2)}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </label>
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
      <div className="ri-rounding">
        <span>Exact rebate <b>{(price / 10).toFixed(1)}¢</b></span>
        <span>Required <b>{expected}¢</b></span>
        <span>Returned <b className={expected === result ? "ri-pass" : "ri-fail"}>{result}¢</b></span>
      </div>
      <p role="status">
        Expected {expected}¢ · Returned {result}¢ ·{" "}
        <strong className={expected === result ? "ri-pass" : "ri-fail"}>
          {expected === result ? "Match" : "Underpaid by 1¢"}
        </strong>
      </p>
      <h3>{misses.length} mismatches in 10,001 prices</h3>
      <div className="ri-map" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => (
          <span
            key={i}
            className={misses[i * 5] !== undefined ? "ri-dot" : ""}
          />
        ))}
      </div>
      <p>
        Each copper mark represents five mismatches. The candidate misses prices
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
        <pre>
          <code>
            {
              'int actual = Rebate.cents(105);\nSystem.out.println("RI_OBSERVED=" + actual);'
            }
            {assert && "\nassertEquals(11, actual);"}
          </code>
        </pre>
        <button onClick={() => setAssert(!assert)}>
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
