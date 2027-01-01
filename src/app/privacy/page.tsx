import Link from "next/link";
import PerformancePreference from "@/components/PerformancePreference";
import { publicPageMetadata } from "@/lib/public-metadata";
import StudySurface from "../study/StudySurface";
import "./privacy.css";

export const metadata = publicPageMetadata("/privacy", "Website performance privacy | eAI", "What homepage performance measurement records, what it excludes, and how to switch it off.");

const signals = [
  ["LCP", "Loading", "How long the largest visible image or block of text takes to appear.", "M3 4h48v32H3zM3 11h48M8 8h1m4 0h1m-5 8h18v14H9zM32 17h13m-13 5h12m-12 5h8M9 28l6-6 5 3 4-3 3 3"],
  ["CLS", "Layout shifts", "How much the page moves unexpectedly as content appears.", "M4 4h29v9H4zM4 26h29v9H4zM4 18h16M42 7v24m-5-5 5 5 5-5M37 12l5-5 5 5"],
  ["INP", "Responsiveness", "How quickly the page shows a change after a click, tap or key press.", "M16 16 38 24l-9 2 6 9-4 2-6-9-5 6zM12 12l-5-5m9 3V3m5 9 5-6M9 17H2m9 5-5 6m20-12h7m5-7h13m-12 6h9"]
] as const;

export default function Page() {
  return <StudySurface>
    <main className="studio-account-page metrics-page">
      <article className="studio-account-card studio-privacy">
        <nav aria-label="Privacy shortcuts">
          <Link href="/">← eAI home</Link>
          <a href="#performance-choice">Measurement settings ↓</a>
        </nav>
        <h1>Website performance privacy</h1>
        <p>Updated November 19, 2026.</p>
        <p>When you open the homepage first, eAI can measure three aspects of performance. The readings cover the lifetime of that browser document, including later navigation within the app. They don’t give a separate time for each page.</p>
        <dl className="metric-key">
          {signals.map(([key, title, explanation, path])=><div key={key}>
            <dt><svg viewBox="0 0 55 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
              <path d={path}/>
            </svg><span>{key}</span>{title}</dt>
            <dd>{explanation}</dd>
          </div>)}
        </dl>
        <h2>What is sent</h2>
        <p>Each report contains the metric name and value, a broad mobile or desktop screen category, and whether you’ve visited another room. The context label is either “home so far” or “after navigation”. It doesn’t include the destination URL. The server adds a performance rating and the deployment revision to its runtime logs.</p>
        <p>The app excludes analytics cookies, visitor identifiers, page queries and fragments, drafts, prompts, messages, answers, account details and saved work from these events. The hosting infrastructure may process ordinary request metadata separately under its normal logging settings.</p>
        <h2>Storage and limits</h2>
        <p>Operators can review the hosting provider’s runtime logs to investigate slowdowns. The hosting plan determines how long the logs are available. There is no separate permanent analytics database or visitor profile.</p>
        <p>Some measurements may be missing if a browser closes, blocks measurement or lacks a required browser feature, or if the service reaches its intake limit.</p>
        <PerformancePreference/>
        <h2>Your learning data</h2>
        <p>Performance events are separate from learning storage and optional AI requests.</p>
        <Link href="/study/privacy">Read Privacy &amp; saved learning →</Link>
        <Link href="/">Return to eAI →</Link>
      </article>
    </main>
  </StudySurface>;
}
