import Link from 'next/link';
import { journeys, journeyKinds } from '@/lib/engineering-problem';
import '@/app/solve-chapter.css';

const symbols = {
  broken: 'M1 13h6l3-9 4 16 3-10 2 3h4',
  compare: 'M2 12h4c5 0 5-7 10-7h6m-3-3 3 3-3 3M6 12c5 0 5 7 10 7h6m-3-3 3 3-3 3',
  understand: 'M12 6C9 4 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7 0-10 2v15',
};

export default function ProblemEntry() {
  return (
    <section className="main-section main-welcome problem-home" aria-labelledby="problem-entry">
      <div className="main-wrap">
        <p className="atlas-eyebrow">Bring a real engineering problem</p>
        <h2 id="problem-entry" tabIndex={-1}>What are you <em>working through?</em></h2>
        <p>Start with one question. Leave with a practical next check.</p>
        <div className="main-start-grid">
          {journeyKinds.map(kind => (
            <Link href={`/engineering/problem?kind=${kind}`} key={kind}>
              <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.35" viewBox="0 0 24 24" aria-hidden="true">
                <path d={symbols[kind]} />
              </svg>
              <div>
                <h3>{journeys[kind].title}</h3>
                <p>{journeys[kind].line}</p>
              </div>
              <b aria-hidden="true">→</b>
            </Link>
          ))}
        </div>
        <Link href="/engineering/problem?example=retry">See a complete worked example first →</Link>
        <details className="home-secondary-entrance">
          <summary>Prefer a fictional case?</summary>
          <p>Inspect a clue, try a model and keep a takeaway.</p>
          <Link href="/engineering/practice">Open the Practice Lab →</Link>
        </details>
      </div>
    </section>
  );
}
