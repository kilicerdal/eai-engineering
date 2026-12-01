import Link from "next/link";
import { publicPageMetadata } from "@/lib/public-metadata";
import PrintReviewGuideButton from "./PrintReviewGuideButton";
import "./review-guide.css";

export const metadata = publicPageMetadata(
  "/engineering/review-guide",
  "Independent reader review guide | eAI Engineering",
  "A structured cold-read guide for evaluating whether eAI project evidence, limitations, and navigation are clear to a new reader.",
);

const prompts = [
  "After scanning the Engineering Studio, what do you think this site helps a visitor understand or do?",
  "Choose one project. Can you explain what happened and point to the evidence that supports your explanation?",
  "Can you distinguish a live behavior from a captured, synthetic, authored, or exploratory example? What wording helped or confused you?",
  "Can you find the reproduction requirements and commands? Are they sufficient to understand what a rerun would involve?",
  "Can you explain one important limitation without help from the author?",
  "Did you find any claim that seemed broader or more certain than its evidence? Record the exact wording and link.",
  "At any point, were you unsure what to do next? Where, and what would have helped?",
  "Can you navigate the project pages with a keyboard and understand where focus is? Note any obstacle.",
  "On a phone, can you read the evidence and use the project controls without awkward zooming or horizontal scrolling?",
  "What single change would most improve the site’s trustworthiness or usefulness for you?",
];

export default function ReviewGuidePage() {
  return (
    <main className="review-guide" id="top">
      <a className="review-skip" href="#review-prompts">Skip to review prompts</a>
      <header className="review-header">
        <Link href="/engineering">← Engineering Studio</Link>
        <PrintReviewGuideButton />
      </header>
      <article>
        <p className="review-eyebrow">INDEPENDENT COLD READ · REVIEW GUIDE</p>
        <h1>Can a new reader follow the evidence?</h1>
        <p className="review-intro">This guide is for a reader who has not been coached through the projects. Ask them to browse the local or public Engineering Studio on their own, then discuss these prompts. Do not explain the intended answer before they respond.</p>
        <p className="review-status"><strong>Status:</strong> Prepared for an independent reader. No independent human review has been completed or claimed.</p>
        <section id="review-prompts" aria-labelledby="prompts-heading">
          <h2 id="prompts-heading">Reader prompts</h2>
          <ol>
            {prompts.map((prompt, index) => <li key={prompt}><label htmlFor={`review-note-${index + 1}`}>{prompt}</label><textarea id={`review-note-${index + 1}`} name={`review-note-${index + 1}`} rows={3} aria-label={`Notes for prompt ${index + 1}`} placeholder="Record the reader’s words or what you observed." /></li>)}
          </ol>
        </section>
        <section className="review-method" aria-labelledby="method-heading">
          <h2 id="method-heading">How to record the review</h2>
          <p>Capture the route, viewport, exact wording or control, and what the reader expected to happen. Separate direct observations from your interpretation. Ask permission before recording a name or personal detail.</p>
          <p>Responses stay only in this open browser page. They are not saved or transmitted; print the page if the reviewer wants to keep their notes.</p>
        </section>
        <details className="review-method">
          <summary>Editorial checklist for a project update</summary>
          <ul>
            <li>Label each example as captured, synthetic, authored, exploratory, or live; link every factual claim to its supporting record.</li>
            <li>Check that the source revision, capture date, release observation, and page copy agree. State when a value was not checked.</li>
            <li>Verify local routes, downloadable files, reproduction steps, limitations, and privacy notes.</li>
            <li>Review the main route at desktop and phone widths. Check keyboard focus, headings, labels, and announced result changes.</li>
            <li>Run the content, evidence, route, metadata, and external-link audits; route external-link failures to editorial review rather than treating a network timeout as a broken page.</li>
          </ul>
        </details>
      </article>
      <footer><Link href="/engineering#projects">Return to project evidence →</Link></footer>
    </main>
  );
}
