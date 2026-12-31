// The label supplies the meaning. Keep the engraved symbols decorative.
const paths = {
  record: "M12 5h18l7 7v31H12z M30 5v9h7 M18 21h13M18 27h13M18 33h8",
  store: "M6 12a18 7 0 1 0 36 0a18 7 0 1 0-36 0v24a18 7 0 0 0 36 0V12 M6 24a18 7 0 0 0 36 0",
  check: "M24 4 41 11v11Q40 36 24 44 8 36 7 22V11z M15 23l6 6 12-13",
  branch: "M12 13v22M12 31q0-8 12-8t12-10 M12 5a4 4 0 1 0 .01 0M36 5a4 4 0 1 0 .01 0M12 35a4 4 0 1 0 .01 0",
  human: "M24 6a8 8 0 1 0 .01 0M8 40q0-13 16-13t16 13z",
  run: "M24 5a19 19 0 1 0 .01 0M19 15l14 9-14 9z",
  inspect: "M20 5a15 15 0 1 0 .01 0M31 31l12 12M11 21h5l3-7 4 13 3-6h4"
};

export default function StageIcon({label}:{label:string}) {
  const path = /human|maker|operator/i.test(label) ? paths.human
    : /persist|postgres|balance/i.test(label) ? paths.store
    : /git|retry|redelivery|independent submissions/i.test(label) ? paths.branch
    : /execution|api|experiment/i.test(label) ? paths.run
    : /policy|boundary|check|expectation|approval|evaluator/i.test(label) ? paths.check
    : /diagnos|observ|reconcil|match|disagreement|investigat/i.test(label) ? paths.inspect
    : paths.record;
  return <svg className="stage-symbol" aria-hidden="true" viewBox="0 0 48 48" width="40" height="40">
    <path d={path} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
  </svg>;
}
