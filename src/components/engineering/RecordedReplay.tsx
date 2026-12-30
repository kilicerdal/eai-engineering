'use client';

import { useState } from 'react';
import Link from 'next/link';
import EvidenceReceipt from '../EvidenceReceipt';
import recorded from '../../../public/evidence/order-once.json';
import { summarizeOrderOnce, type OrderOnceCapture } from '@/lib/engineering-story';

const replay = summarizeOrderOnce(recorded as OrderOnceCapture);

export default function RecordedReplay() {
  const [fault, setFault] = useState(false);
  const steps = fault ? replay.faulty : replay.control;
  const last = steps.at(-1)!;

  return (
    <section id="recorded-replay" className="main-section main-replay" aria-labelledby="replay-title">
      <div className="main-wrap main-split">
        <div>
          <p className="atlas-eyebrow">SEE WHAT BREAKS / RECORDED EVIDENCE</p>
          <h2 id="replay-title">The same request.<br />A different outcome.</h2>
          <p>A checkout response can look successful while creating a second order. Compare the identity returned in each recorded run.</p>
          <p className="main-small">Recorded local execution · Authored offline scenario · Synthetic data · PostgreSQL · No live execution or model call on this page.</p>
          <Link href="/engineering/order-once#evidence">Follow the complete evidence →</Link>
          <EvidenceReceipt kind="Historical recorded comparison" performed="A bundled comparison of a healthy checkout and a seeded duplicate-replay fault." notPerformed="No checkout request, database, model or cloud service is executed by switching these recorded views." source="/evidence/order-once.json" sourceLabel="Inspect the original record" recordedAt={recorded.generatedAt} />
        </div>
        <div className="main-replay-panel" data-result={fault?"fault":"healthy"}>
          <table className="retry-table">
            <caption>Recorded checkout retries</caption>
            <thead><tr><th scope="col">On retry</th><th scope="col">Healthy</th><th scope="col">Defect</th></tr></thead>
            <tbody>
              <tr><th scope="row">HTTP status</th>{[replay.control,replay.faulty].map((run,i)=><td key={i}>{run.at(-1)!.actual.status}</td>)}</tr>
              <tr><th scope="row">Order ID</th>{[replay.control,replay.faulty].map((run,i)=><td key={i}>{run.at(-1)!.actual.sameOrder?"Same":"Changed"}</td>)}</tr>
            </tbody>
          </table>
          <div className="main-segments" role="group" aria-label="Recorded checkout scenario">
            <button aria-pressed={!fault} onClick={() => setFault(false)}>Healthy control</button>
            <button aria-pressed={fault} onClick={() => setFault(true)}>Injected defect</button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p className="main-result-label">{fault ? 'DEFECT DETECTED' : 'CONTROL PASSED'}</p>
            <h3>{fault ? 'A second order was created.' : 'The original order was returned.'}</h3>
            <dl className="main-observations"><div><dt>First checkout</dt><dd>{steps[0].actual.status}</dd></div><div><dt>Repeated checkout</dt><dd>{last.actual.status}</dd></div><div><dt>Same order identity</dt><dd>{last.actual.sameOrder ? 'Yes' : 'No'}</dd></div><div><dt>Retry assertion</dt><dd>{last.passed ? 'Passed' : 'Failed as expected'}</dd></div></dl>
          </div>
          <p className="main-small">Expected on retry: status 200 and the same order identity. A fault case is meaningful alongside its passing healthy control.</p>
          <a href="/evidence/order-once.json" download>Download the captured result ↓</a>
          <details><summary>Source, capture date &amp; reproduction</summary><p>Version {recorded.source.tag} · Source <code>{recorded.source.commit}</code></p><p>Captured {recorded.generatedAt}. This is a historical run, not a current CI status.</p><pre>{recorded.reproduction}</pre><a href={`${recorded.source.repository}/tree/${recorded.source.commit}`} target="_blank" rel="noreferrer">Inspect pinned source ↗</a></details>
        </div>
      </div>
    </section>
  );
}
