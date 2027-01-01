import "./contract.css";

const stages = [
  { label: "Proposal", detail: "Test expects 101 to pass.", icon: "M16 6h27l9 9v34H16ZM43 6v9h9M23 22h21m-21 7h15m-15 7h11" },
  { label: "Independent comparison", detail: "The contract allows 1 through 100.", icon: "M9 9h18v35H9ZM37 9h18v35H37ZM14 18h8m-8 8h8m-8 8h5m23-16h8m-8 8h8m-8 8h5M27 28h10" },
  { label: "Disagreement", detail: "The expectation exceeds the limit.", icon: "M32 5 57 28 32 51 7 28ZM32 16v15m0 4v4M2 28h5m50 0h5" },
  { label: "Human review", detail: "The proposal remains unapproved.", icon: "M41 22a15 15 0 1 1-30 0 15 15 0 1 1 30 0ZM37 33l15 16 4-4-16-15M22 17v10m8-10v10" },
];

export default function ContractPlate() {
  return (
    <>
      <figure className="contract-ruler" aria-label="Illustrative integer amounts around the upper limit">
        <div className="contract-ticks">
          {[98,99,100,101,102,103].map(value => (
            <span key={value} data-edge={value === 100 || value === 101 || undefined}>{value}</span>
          ))}
        </div>
        <figcaption><span>1–100 · Accepted</span><span>101+ · Rejected</span></figcaption>
      </figure>
      <ol className="approval-trace" aria-label="Review of the synthetic test">
        {stages.map(stage => (
          <li key={stage.label}>
            <svg viewBox="0 0 64 56" aria-hidden="true" width="64" height="56" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2 51h60M32 1v54" opacity=".4" strokeWidth="1" strokeDasharray="2 2"/>
              <path d={stage.icon} strokeLinejoin="round"/>
            </svg>
            <div><b>{stage.label}</b>{stage.detail}</div>
          </li>
        ))}
      </ol>
    </>
  );
}
