"use client";

import { useState } from "react";
import Link from "next/link";
import recorded from "../../../public/evidence/order-once.json";
import claims from "../../../public/evidence/claim-redelivery.json";
import { summarizeOrderOnce, type OrderOnceCapture } from "@/lib/engineering-story";

const replay = summarizeOrderOnce(recorded as OrderOnceCapture);
const retry = replay.control.at(-1)!.actual;
const defect = replay.faulty.at(-1)!.actual;
const claim = claims.stages.find(stage => stage.id === "redelivery")!;

function ResponseCode({status}:{status:number}) {
  const digits = String(status);
  return <strong>HTTP <span>{digits.slice(0,-1)}<b>{digits.slice(-1)}</b></span></strong>;
}

export default function RetryComparison() {
  const [choice, select] = useState("");
  return <section className="retry-comparison" aria-labelledby="retry-prediction">
    <p className="atlas-eyebrow">RECORDED REPLAYS · SYNTHETIC DATA</p>
    <h2 id="retry-prediction">Which retry created a duplicate?</h2>
    <div className="retry-pair">
      <div>Checkout retry<ResponseCode status={retry.status}/></div>
      <div>Claim redelivery<ResponseCode status={claim.apiStatus}/></div>
    </div>
    <div role="group" aria-labelledby="retry-prediction" className="retry-choices">
      {["Checkout", "Claim", "Neither"].map(label =>
        <button key={label} type="button" aria-pressed={choice === label} onClick={()=>select(label)}>{label}</button>)}
    </div>
    <div aria-live="polite">
      {choice && <div className="retry-reveal">
        <strong>{choice === "Neither" ? "Exactly. " : "Neither did. "}Both kept one record.</strong>
        <p>Checkout returned the original order. The claim service replayed its original success response with {claim.persistedClaims} stored claim.</p>
        <p>In a separate checkout test, an injected defect also returned HTTP {defect.status}. This time the order ID changed. Check what was stored before judging the status code.</p>
        <Link href="/engineering/order-once#evidence">Inspect checkout →</Link>{" · "}
        <Link href="/engineering/claim-twice#evidence">Inspect claim →</Link>
      </div>}
    </div>
  </section>;
}
