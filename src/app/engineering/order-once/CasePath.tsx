import "server-only";
import "./case-path.css";

// One small diagram per case. Every symbol has a named destination in the study.
const paths = {
  checkout: ["#ebc489", [
    ["predict", "Checkout", "M2 3h3l3 12h12l3-9H6M10 20h1m7 0h1"],
    ["business-outcomes", "Retry", "M3 11a9 9 0 1 1 2 7M3 4v7h7M10 13h6"],
    ["evidence", "Compare IDs", "M2 4h20v16H2zM6 9h7M6 14h4m3 0 2 2 4-5"],
  ]],
  claims: ["#a9d5a5", [
    ["delivery", "Storage", "M4 2h12l4 4v16H4zM8 9h8M8 13h8M8 17h5"],
    ["claim-brief-heading", "How it works", "M2 6h15l-4-4m4 4-4 4M22 18H7l4 4m-4-4 4-4"],
    ["evidence", "Check rows", "M2 3h20v18H2zM2 9h20M2 15h20M9 3v18"],
  ]],
  settlement: ["#94d7c9", [
    ["brief", "Match terms", "M2 6h19l-4-4m4 4-4 4M22 18H3l4 4m-4-4 4-4"],
    ["recovery", "Recover", "M3 11a9 9 0 1 1 2 7M3 4v7h7m2-5v6l4 2"],
    ["oracle", "Reconcile", "M12 2v19M5 22h14M3 6h18M5 6l-4 9q4 4 8 0ZM19 6l-4 9q4 4 8 0Z"],
  ]],
  investigator: ["#a9d9f2", [
    ["five-minute-demo", "Trace alert", "M1 12h5l3-8 5 16 3-8h6"],
    ["blind-evaluation", "Test cause", "M16 16l6 6M2 10a8 8 0 1 0 16 0 8 8 0 1 0-16 0M7 10h6"],
    ["model-comparison", "Verify sources", "M2 3h9v18H2zM14 4h8M14 10h8m-8 6 3 3 5-6"],
  ]],
} as const;

export default function CasePath({study}: {study: keyof typeof paths}) {
  const [color, steps] = paths[study];
  return <ol className="case-path" style={{color}} aria-label="Investigation path">
    {steps.map(([id,label,d])=><li key={id}>
      <a href={'#'+id}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d={d} stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        {label}
      </a>
    </li>)}
  </ol>
}
