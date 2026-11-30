'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import type { SavedLink } from '@/lib/your-space';

type View = 'recent' | 'active' | 'complete';

export default function ProgressStatusBrowser({ recent, saved, view, onViewChange }: { recent: SavedLink[]; saved: SavedLink[]; view: View; onViewChange: (view: View) => void }) {
  const choices = useMemo(() => ({
    recent,
    active: recent.filter((item) => item.status === 'In progress'),
    complete: saved.filter((item) => item.status === 'Completed'),
  }), [recent, saved]);
  const labels: Record<View, string> = { recent: 'Recently opened', active: 'In progress', complete: 'Completed' };
  const items = choices[view];

  return <details className="space-status-browser">
    <summary>Browse work by status</summary>
    <div className="space-status-tabs" role="group" aria-label="Filter work by status">
      {(Object.keys(labels) as View[]).map((key) => <button key={key} type="button" aria-pressed={view === key} onClick={() => onViewChange(key)}>
        {labels[key]} <span>({choices[key].length})</span>
      </button>)}
    </div>
    {items.length ? <ul className="space-items">{items.slice(0, 8).map((item) => <li key={item.id}>
      <small>{item.status ?? 'Saved'} · {item.kind}</small>
      <h3><Link href={item.href}>{item.title} →</Link></h3>
      <p>{item.detail}</p>
    </li>)}</ul> : <p className="space-status-empty">{view === 'complete' ? 'Finished books you add to your shelf will appear here.' : view === 'active' ? 'When you start a reading or study session, it will appear here.' : 'Recently opened work will appear here as you explore.'}</p>}
    <p className="space-status-note">These labels summarize saved browser data. They do not score learning or infer understanding.</p>
  </details>;
}
