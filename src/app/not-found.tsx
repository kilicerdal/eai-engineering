import Link from "next/link";

export default function NotFound() {
  return (
    <main className="your-space" data-notice="interrupted">
      <div className="space-wrap">
        <header>
          <small>404 / PAGE UNAVAILABLE</small>
          <h1>This page isn’t here.</h1>
          <p>The link may be old or incomplete. Your saved work is unaffected.</p>
        </header>
        <nav className="welcome-entrances" aria-label="Continue exploring">
          <article><span>01 / eAI</span><h2 style={{fontSize:"clamp(22px,2vw,28px)"}}><Link href="/engineering/projects">Projects&nbsp;→</Link></h2><p>Explore engineering cases and their evidence.</p></article>
          <article><span>02 / dAI</span><h2 style={{fontSize:"clamp(22px,2vw,28px)"}}><Link href="/study">Learning Studio&nbsp;→</Link></h2><p>Find a book, painting, story or practice session.</p></article>
          <article><span>03 / YOUR SPACE</span><h2 style={{fontSize:"clamp(22px,2vw,28px)"}}><Link href="/your-space">Saved work&nbsp;→</Link></h2><p>Continue a draft or reopen a saved study.</p></article>
        </nav>
        <section className="space-room-links">
          <Link href="/">← eAI home</Link>
          <Link href="/start">Choose a starting point</Link>
          <Link href="/guide">Get help</Link>
        </section>
      </div>
    </main>
  );
}
