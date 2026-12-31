import "server-only";
import Image from "next/image";
import CaseInspection, {type Observation} from "./CaseInspection";

const captures = {
  "/images/engineering/settlementlab-v41/operations.png": ["V4.1 · Settlement operations", [
    ["Jobs", "Three jobs completed. The third job needed a second attempt.", [34,38.7,22,8.3]],
    ["Outbox", "Three events still await delivery. Settlement can finish before the observer receives anything.", [51,56,15,8.7]],
  ]],
  "/images/engineering/settlementlab-v22.png": ["V2.2 · Shared ledger", [
    ["Balance", "The synthetic broker holds $427,500 in shared cash after the transfer.", [71,29.7,24,6.7]],
    ["Trades", "The blotter distinguishes the settled trade from the trade that only reached matching.", [70,49,10,7]],
  ]],
  "/images/engineering/settlementlab-v21.png": ["V2.1 · Trade matching", [
    ["Price", "The broker entered $42.75. The manager entered $42.80.", [33,68,21,2.3]],
    ["Allocation", "The manager allocated 9,900 shares against a declared 10,000.", [33,75.5,21,2.3]],
  ]],
  "/images/engineering/agent-reliability-lab.png": ["V4.2 · Agent Reliability Lab", [
    ["Score", "Recovery guidance produced 23 grounded diagnoses in 24 synthetic runs. The original prompt produced 19.", [67,33.5,23,26.5]],
    ["Scope", "The viewer shows a recorded investigation. Browsing it makes no model calls.", [9.5,64,29,5]],
  ]],
} as const satisfies Record<string, readonly [string, readonly Observation[]]>;

export default function CaseCapture({src, alt, height, eager=false}:{
  src:keyof typeof captures; alt:string; height:number; eager?:boolean;
}) {
  const [title, notes] = captures[src];
  const image = <Image src={src} alt={alt} width={1440} height={height} unoptimized loading={eager?"eager":"lazy"} />;
  return (
    <section className="study-capture">
      <div>
        <CaseInspection capture title={title} notes={notes}>{image}</CaseInspection>
        <label><input type="checkbox" />Actual size</label>
        <a href={src}>Open full-size capture →</a>
      </div>
      <div role="region" aria-label={alt+" · scroll to inspect"} tabIndex={0}>{image}</div>
    </section>
  );
}
