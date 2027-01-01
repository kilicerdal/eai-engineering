'use client';

import { useState } from 'react';
import Link from 'next/link';

type Track = {
  id: string;
  title: string;
  code: string;
  total: number;
  domains: { id: string; title: string; count: number }[];
};

export default function CoverageView({ tracks }: { tracks: Track[] }) {
  const [id, setId] = useState(tracks[0].id);
  const [threshold, setThreshold] = useState(10);
  const track = tracks.find(t => t.id === id)!;
  const smaller = track.domains.filter(d => d.count < threshold).length;
  const mixed = smaller > 0 && smaller < track.domains.length;

  return <div className="practice-wrap">
    <p className="practice-kicker">A CLEARER PICTURE</p>
    <h1>What our question bank covers.</h1>
    <p>{tracks.length} paths · {tracks.reduce((n,t) => n + t.total, 0).toLocaleString()} existing questions. Practice Lab cases are separate and are not counted as certification questions.</p>
    <label>Choose a path
      <select value={id} onChange={e => setId(e.target.value)}>
        {tracks.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
      </select>
    </label>
    <h2>{track.title} · {track.code}</h2>
    <p>{track.total} questions across {track.domains.length} domains.</p>
    <details>
      <summary>Highlight smaller samples · optional</summary>
      <label>Highlight domains with fewer than
        <input type="number" min={1} max={100} value={threshold} onChange={e => setThreshold(Math.max(1,Math.min(100,Number(e.target.value)||1)))}/>
      </label>
      <p>This is your sample-size threshold. Counts do not measure question quality, official exam weights or readiness.</p>
    </details>
    <div className="practice-table">
      <table className="practice-coverage">
        <caption>Current authored bank, by domain</caption>
        <thead><tr><th scope="col">Domain</th><th scope="col">Questions</th></tr></thead>
        <tbody>
          {track.domains.map(d => <tr key={d.id}>
            <th scope="row">{d.title}
              {mixed && d.count < threshold && <small>Smaller sample at your threshold</small>}
            </th>
            <td>{d.count}</td>
          </tr>)}
        </tbody>
        <tfoot><tr><td colSpan={2}>
          {mixed ? 'All unmarked domains are at or above your threshold' :
            smaller ? 'All domains fall below your threshold' : 'At or above your threshold in every domain'} · {threshold} {threshold === 1 ? 'question' : 'questions'}
        </td></tr></tfoot>
      </table>
    </div>
    <p>Original question IDs, explanations and earlier attempt grades remain in the Certification Studio. No result is recalculated here.</p>
    <Link href="/study/certifications">Open certification paths and edition history →</Link>
    <p><Link href="/engineering/practice">Return to a small practice case →</Link></p>
  </div>;
}
