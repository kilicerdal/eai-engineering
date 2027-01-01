import "server-only";
import {Fragment, type ReactNode} from "react";
import CaseInspection, {type Observation} from "./CaseInspection";
import "./case-report.css";

type Props = {
  title: string;
  date: string;
  revision: string;
  notes: readonly Observation[];
  children: ReactNode;
};

export default function CaseReport({title, date, revision, notes, children}: Props) {
  return <div className="case-report">
    <div className="case-register">
      <strong>{title}</strong>
      <time dateTime={date}>{date.slice(0,10)}</time>
      <code>{revision.slice(0,8)}</code>
      <CaseInspection title={title} notes={notes}>{children}</CaseInspection>
    </div>
    {children}
  </div>;
}

// Short, runnable examples against the downloadable records. No live services.
const examples = {
  checkout: {
    file: "order-once.json",
    setup: "const { expected, actual } = record.divergence;",
    check: "expect(actual.sameOrder).toBe(expected.sameOrder);",
    note: "Fails on the injected defect. The retry returned a different order even though the total stayed the same.",
  },
  claims: {
    file: "claim-redelivery.json",
    setup: 'const retry = record.stages.find(s => s.id === "redelivery");',
    check: "expect(retry?.persistedClaims).toBe(1);\nexpect(retry?.sameClaimAsFirst).toBe(true);",
    note: "Both deliveries returned 201. Comparing claim identity tells us whether the worker reused the stored claim.",
  },
  settlement: {
    file: "settlementlab-v41/summary.json",
    setup: "const { expected_movements: plan, observed_movements: posted } = record.oracle_sample;",
    check: "expect(posted).toEqual(plan);",
    note: "Checks each signed movement in the recorded sample. An equal debit and credit could still transfer the wrong amount.",
  },
};

export function CaseCheck({example}:{example:keyof typeof examples}) {
  const {file,setup,check,note} = examples[example];
  const name = file.split("/").at(-1);
  const critical = <mark>{check.split(/(?<=expect\()|(?=\.to)/).map((part,i)=>
    <Fragment key={i}>{i>0&&<wbr/>}{part}</Fragment>
  )}</mark>;
  return <div className="case-check">
    <div><span>{example==="claims" && <sup className="claim-reference" aria-hidden="true">A</sup>}Playwright · Example assertion</span>
      <pre>{critical}</pre>
      <details>
        <summary>Implementation details</summary>
        <p>Save the <a href={"/evidence/"+file} download>recorded JSON ↓</a> beside the test as <code>{name}</code>. This example reads the saved file locally.</p>
        <pre><code>{`import { test, expect } from "@playwright/test";
import record from "./${name}";

test("check the ${example} record", () => {
  ${setup}
  `}{critical}{`
});`}</code></pre>
      </details>
    </div>
    <p>{note}</p>
  </div>;
}

export function CaseFigure({title, notes, children}: Pick<Props,"title"|"notes"|"children">) {
  return <div>
    {children}
    <CaseInspection title={title} notes={notes}>{children}</CaseInspection>
  </div>;
}
