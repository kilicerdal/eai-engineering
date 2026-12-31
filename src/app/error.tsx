"use client";
import Link from "next/link";

export default function ErrorPage({retry}: {error:unknown; retry:()=>void}) {
  return (
    <main className="your-space" data-notice="interrupted">
      <div className="space-wrap">
        <header role="alert">
          <small>PAGE INTERRUPTED</small>
          <h1>This page needs another try.</h1>
          <p>Loading stopped before the page was ready. Copy any unsaved work you can still see before trying again.</p>
        </header>
        <div className="companion-actions">
          <button type="button" onClick={retry}>Try loading again</button>
          <Link href="/">← eAI home</Link>
          <Link href="/your-space">Return to your saved work →</Link>
          <Link href="/guide/saving">Saving and recovery help</Link>
        </div>
      </div>
    </main>
  );
}
