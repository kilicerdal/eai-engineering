import Link from 'next/link';
import './practice.css';

// The site's RoomWayfinding rail already provides the masthead and back link.
export default function PracticeLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="practice-page">
      <a className="practice-skip" href="#practice-content">Skip to practice</a>
      <div id="practice-content">{children}</div>
      <footer className="practice-footer">
        <p>From curiosity to a useful next check.</p>
        <Link href="/engineering/problem">Work on your own problem →</Link>
        <Link href="/study/certifications">Certification Studio →</Link>
        <nav aria-label="Site navigation">
          <Link href="/">eAI · Intelligence Engineered</Link>
          <Link href="/engineering/practice">Practice Lab</Link>
          <Link href="/engineering">Engineering Studio</Link>
          <Link href="/study">Learning Studio</Link>
        </nav>
      </footer>
    </main>
  );
}
