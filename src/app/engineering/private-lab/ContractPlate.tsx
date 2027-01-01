import "./contract.css";

const inputs = [
  { label: "Proposal", outcome: "Accept 101", detail: "The generated test expects a pass." },
  { label: "Independent comparison", outcome: "Reject 101", detail: "The contract allows 1 through 100." },
];

function BoundaryScale() {
  return (
    <figure className="contract-ruler" aria-label="Illustrative integer amounts around the upper limit">
      <span className="contract-pointer">Proposed test · Accept</span>
      <div className="contract-ticks">
        {[98,99,100,101,102,103].map(value => (
          <span key={value} data-edge={value === 100 || value === 101 || undefined}>{value}</span>
        ))}
      </div>
      <span className="contract-pointer">Contract · Reject</span>
      <figcaption><span>1–100 · Accepted</span><span>101+ · Rejected</span></figcaption>
    </figure>
  );
}

export default function ContractPlate() {
  return (
    <div className="contract-comparison">
      <BoundaryScale/>
      <div className="approval-trace" role="group" aria-label="Review of the synthetic test">
        <dl className="contract-sheets">
          {inputs.map(input=><div key={input.label}>
            <dt>{input.label}</dt>
            <dd><b>{input.outcome}</b>{input.detail}</dd>
          </div>)}
        </dl>
        <svg className="contract-join" aria-hidden="true" viewBox="0 0 400 42" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M100 0V12Q100 18 106 18H194Q200 18 200 24V38M300 0V12Q300 18 294 18H206Q200 18 200 24" vectorEffect="non-scaling-stroke"/>
          <path d="M196 34L200 41L204 34Z" fill="currentColor" stroke="none"/>
        </svg>
        <div className="contract-conflict">
          <b>Disagreement</b>
          <span>The expectation exceeds the limit.</span>
        </div>
        <div className="contract-review">Human review <strong>Unapproved</strong></div>
      </div>
    </div>
  );
}
