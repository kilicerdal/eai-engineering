import ReplayDial from './ReplayDial';
import Link from 'next/link';
import EvidenceReceipt from '../EvidenceReceipt';
import recorded from '../../../public/evidence/order-once.json';
import { summarizeOrderOnce, type OrderOnceCapture } from '@/lib/engineering-story';
import './recorded-replay.css';

const replay = summarizeOrderOnce(recorded as OrderOnceCapture);
const runs = [replay.control, replay.faulty];

export default function RecordedReplay() {
  return (
    <section id="recorded-replay" className="main-section main-replay" aria-labelledby="replay-title">
      <div className="main-wrap main-split">
        <div>
          <p className="atlas-eyebrow">Recorded evidence　/　Checkout</p>
          <h2 id="replay-title">The same request.<br /><em>A different outcome.</em></h2>
          <p>Both retries look successful. Only one returns the original order ID.</p>
          <p className="main-small">Recorded locally with synthetic data in PostgreSQL. No live execution or model calls.</p>
          <Link href="/engineering/order-once#evidence">Follow the complete evidence →</Link>
          <EvidenceReceipt kind="Historical recorded comparison" performed="A bundled comparison of a healthy checkout and a seeded duplicate-replay fault." notPerformed="No checkout request, database, model or cloud service is executed by switching these recorded views." source="/evidence/order-once.json" sourceLabel="Inspect the original record" recordedAt={recorded.generatedAt} />
        </div>
        <ReplayDial scenarios={runs.map(([,retry]) => retry.actual)}>
          <table className="retry-table" aria-label="Recorded checkout retries">
            <thead><tr><th scope="col">Checkout</th><th scope="col">Healthy</th><th scope="col">Defect</th></tr></thead>
            <tbody>
              <tr><th scope="row">First status</th>{runs.map(([first], i) => <td key={i}>{first.actual.status}</td>)}</tr>
              <tr><th scope="row">Retry status</th>{runs.map(([, retry], i) => <td key={i}>{retry.actual.status}</td>)}</tr>
              <tr><th scope="row">Order ID</th>{runs.map(([, retry], i) => <td key={i}>{retry.actual.sameOrder ? 'Same' : 'Changed'}</td>)}</tr>
              <tr><th scope="row">Retry check</th>{runs.map(([, retry], i) => <td key={i}>{retry.passed ? 'Passed' : 'Failed'}</td>)}</tr>
            </tbody>
          </table>
          <p className="main-small">A safe retry returns HTTP 200 with the original order ID.</p>
          <a href="/evidence/order-once.json" download>Download the captured result ↓</a>
          <details><summary>Source, capture date &amp; reproduction</summary><p>Version {recorded.source.tag} · Source <code>{recorded.source.commit}</code></p><p>Captured {recorded.generatedAt}. This snapshot describes the authored offline scenario at the pinned revision.</p><pre>{recorded.reproduction}</pre><a href={`${recorded.source.repository}/tree/${recorded.source.commit}`} target="_blank" rel="noreferrer">Inspect pinned source ↗</a></details>
        </ReplayDial>
      </div>
    </section>
  );
}
