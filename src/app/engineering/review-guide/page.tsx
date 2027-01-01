import Link from "next/link";
import { publicPageMetadata } from "@/lib/public-metadata";
import PrintReviewGuideButton, { ReviewNote } from "./PrintReviewGuideButton";
import "./review-guide.css";

export const metadata = publicPageMetadata(
  "/engineering/review-guide",
  "Independent reader review guide | eAI Engineering",
  "A structured cold-read guide for evaluating whether eAI project evidence, limitations, and navigation are clear to a new reader.",
);

const prompts = [
  "After a quick look at Engineering Studio, what do you think you can do here?",
  "Choose a project. What happened? Show me the evidence that led you to that conclusion.",
  "Which parts run live? Which use recorded results, synthetic data or written examples? Point to any labels that left you unsure.",
  "Find the commands for a rerun. What would you need to install or prepare first?",
  "What is one conclusion this evidence cannot support?",
  "Which claim, if any, goes beyond the evidence? Copy its exact wording and link.",
  "Where did you hesitate about the next step? What would have helped?",
  "Try the project with a keyboard. Where, if anywhere, did you lose track of focus or get stuck?",
  "On a phone, did you need to zoom or scroll sideways? If so, where?",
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
        <p className="review-intro">Invite a first-time reader to explore Engineering Studio on their own. Ask these questions after they browse, and give them time to answer before offering any guidance.</p>
        <p className="review-status"><strong>Prepared for an independent reader.</strong> No independent human review has been completed or claimed.</p>
        <section id="review-prompts" aria-labelledby="prompts-heading">
          <h2 id="prompts-heading">Reader prompts</h2>
          <p className="review-retention">Notes are not saved or transmitted. Print this page before leaving to keep a copy.</p>
          <ol>
            {prompts.map((prompt, index) => <li key={prompt}><label htmlFor={`review-note-${index + 1}`}>{prompt}</label><ReviewNote number={index + 1} /></li>)}
          </ol>
        </section>
        <section className="review-method" aria-labelledby="method-heading">
          <h2 id="method-heading">How to record the review</h2>
          <p>Record the page, screen size, exact wording or control, and what the reader expected. Keep their words separate from your interpretation. Ask permission before recording any personal details.</p>
          <p>Return to the <a href="#top">print button</a> to keep a copy of this review.</p>
        </section>
        <details className="review-method">
          <summary>Editorial checklist for a project update</summary>
          <ul>
            <li>Label each example as captured, synthetic, authored, exploratory, or live. Link each factual claim to its supporting record.</li>
            <li>Check that the source revision, capture date, release observation, and page copy agree. State when a value was not checked.</li>
            <li>Verify local routes, downloadable files, reproduction steps, limitations, and privacy notes.</li>
            <li>Review the main route at desktop and phone widths. Check keyboard focus, headings, labels, and announced result changes.</li>
            <li>Run the content, evidence, route, metadata and external-link audits. Review any link that times out before marking it as broken.</li>
          </ul>
        </details>
      </article>
      <footer><Link href="/engineering#projects">Return to project evidence →</Link></footer>
    </main>
  );
}
