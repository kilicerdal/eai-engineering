import Link from 'next/link';
import ReplayDial from './ReplayDial';
import RecordTab from './RecordTab';
import EvidenceReceipt from '../EvidenceReceipt';
import recorded from '../../../public/evidence/order-once.json';
import { summarizeOrderOnce, type OrderOnceCapture } from '@/lib/engineering-story';
import './recorded-replay.css';
import './readings.css';
import './replay-checks.css';

const capture = recorded as OrderOnceCapture;
const replay = summarizeOrderOnce(capture);
const runs = [replay.control, replay.faulty];
const checks = [capture.control, capture.fault].map(run => {
  const inspections = run.steps.filter(step => step.action === 'inspect');
  const history = inspections.find(step => step.expected.count === 1);
  const inventory = inspections.find(step => step.expected.stock);
  const cart = inspections.find(step => step.expected.total === 0);
  return {
    orders: history?.actual.count,
    stock: inventory && (inventory.passed ? 'Matched' : 'Mismatch'),
    cart: cart?.actual.count,
  };
});

export default function RecordedReplay() {
  return (
    <section id="recorded-replay" className="main-section main-replay" aria-labelledby="replay-title">
      <div className="main-wrap main-split">
        <div>
          <p className="atlas-eyebrow">Recorded evidence　/　Checkout</p>
          <h2 id="replay-title">What did the <em>database keep?</em></h2>
          <p>The healthy run checked the order, stock and cart. In the defect run, the retry failed before those checks could run.</p>
          <p className="main-small">Synthetic data · Local PostgreSQL capture · No live requests</p>
        </div>
        <ReplayDial scenarios={runs.map(([,retry]) => retry.actual)}>
          <table className="retry-table" aria-label="Recorded checkout retries">
            <caption>Recorded results · Both runs</caption>
            <thead><tr><th scope="col">Checkout</th><th scope="col">Healthy</th><th scope="col">Defect</th></tr></thead>
            <tbody>
              <tr className="meter-row"><th scope="row">First status</th>{runs.map(([first], i) => <td key={i}>{first.actual.status}</td>)}</tr>
              <tr className="retry-change meter-row"><th scope="row">Retry status</th>{runs.map(([, retry], i) => <td key={i}>{retry.actual.status}</td>)}</tr>
              <tr className="retry-change"><th scope="row"><code>sameOrder</code></th>{runs.map(([, retry], i) => <td key={i}>{String(retry.actual.sameOrder)}</td>)}</tr>
              <tr><th scope="row">Retry check</th>{runs.map(([, retry], i) => <td key={i}>{retry.passed ? 'Passed' : 'Failed'}</td>)}</tr>
            </tbody>
            <tbody>
              <tr><th scope="rowgroup" colSpan={3}>Database checks after the retry</th></tr>
              <tr><th scope="row">Orders saved</th>{checks.map((check, i) => <td key={i} data-unchecked={check.orders == null || undefined}>{check.orders ?? 'Not run'}</td>)}</tr>
              <tr><th scope="row">Stock check</th>{checks.map((check, i) => <td key={i} data-unchecked={check.stock == null || undefined}>{check.stock ?? 'Not run'}</td>)}</tr>
              <tr><th scope="row">Cart items</th>{checks.map((check, i) => <td key={i} data-unchecked={check.cart == null || undefined}>{check.cart ?? 'Not run'}</td>)}</tr>
            </tbody>
          </table>
          <div className="retry-sources">
            <a href="/evidence/order-once.json">Open capture →</a>
            <RecordTab href="/evidence/order-once.json" label="Download JSON"/>
          </div>
          <Link href="/engineering/order-once#evidence">Follow the complete evidence →</Link>
          <details>
            <summary>Source, capture date &amp; reproduction</summary>
            <p>Version {recorded.source.tag} · Source <code>{recorded.source.commit}</code></p>
            <p>Captured {recorded.generatedAt}. The snapshot records this offline scenario at the revision linked below.</p>
            <pre>{recorded.reproduction}</pre>
            <a href={`${recorded.source.repository}/tree/${recorded.source.commit}`} target="_blank" rel="noreferrer">Inspect pinned source ↗</a>
            <EvidenceReceipt kind="Historical recorded comparison" performed="A bundled comparison of a healthy checkout and a seeded duplicate-replay fault." notPerformed="No checkout request, database, model or cloud service is executed by switching these recorded views." source="/evidence/order-once.json" sourceLabel="Inspect the original record" recordedAt={recorded.generatedAt} />
          </details>
        </ReplayDial>
      </div>
    </section>
  );
}
