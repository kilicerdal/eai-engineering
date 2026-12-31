"use client";
import Link from "next/link";

export default function StudyError({retry}: {error:unknown; retry:()=>void}) {
  return (
    <main className="your-space" data-notice="interrupted">
      <div className="space-wrap">
        <header role="alert">
          <small>dAI / LEARNING STUDIO</small>
          <h1>This learning page could not be opened.</h1>
          <p>Copy any unsaved writing you can still see before retrying. Trying again keeps your browser storage intact.</p>
        </header>
        <div className="companion-actions">
          <button type="button" onClick={retry}>Try this page again</button>
          <Link href="/study">← Back to Learning Studio</Link>
          <Link href="/your-space">Find saved work →</Link>
          <Link href="/guide/saving">Recovery help</Link>
        </div>
      </div>
    </main>
  );
}
