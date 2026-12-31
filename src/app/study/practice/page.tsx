import "./entry.css";
import StudyGuide from "@/components/StudyGuide";
import Link from "next/link";
import StudyNavigation from "@/components/StudyNavigation";
import StudyPractice from "@/components/StudyPractice";
import SharedAIChat from "@/components/SharedAIChat";
import {privatePageMetadata} from '@/lib/public-metadata';
export const metadata=privatePageMetadata('Foundational Practice | dAI Learning Studio','Work through optional practice questions and keep learning notes in your browser. These exercises are not a public score report or exam simulation.');
export default function FoundationalPractice() {
  return (
    <main>
      <StudyNavigation />
      <header className="practice-opening">
        <p className="studio-eyebrow">FOUNDATIONAL PRACTICE</p>
        <h1>Try a question. <em>See why.</em></h1>
        <p>Pick a track and check your reasoning.</p>
        <div>
          <a href="#practice-question">Question ↓</a>
          <Link href="/study#exam-preparation">Exam prep →</Link>
        </div>
      </header>
      <StudyPractice />
      <div className="mx-auto max-w-7xl px-6"><StudyGuide section="Foundational practice">Choose a track and try a question. Select an answer and check it, or reveal a hint if you are stuck. These exercises cover selected skills and do not simulate an exam.</StudyGuide></div>
      <SharedAIChat />
    </main>
  );
}
