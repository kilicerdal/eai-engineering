import "./directory-print.css";
import { DirectoryDrawing } from "./DirectoryDrawings";
import Link from "next/link";
import StudyHome from "./StudyHome";
import {publicPageMetadata} from "@/lib/public-metadata";
export const metadata=publicPageMetadata("/study","dAI Learning Studio | Explore what you don’t yet know","Explore ideas with an AI tutor, study your own materials, and build understanding through focused practice.");

export default function Page(){
  return <StudyHome entrance={
    <nav className="studio-start-choices" aria-label="Choose your next step">
      <a href="#learning-rooms"><DirectoryDrawing scene="sky"/><strong>Explore an idea</strong><span>Start with a book, a painting or a discovery.</span></a>
      <Link href="/study/tutor"><DirectoryDrawing scene="inquiry"/><strong className="question-pair">Work through a question</strong><span>Bring a question and test your reasoning.</span></Link>
      <Link href="/study/certifications"><DirectoryDrawing scene="award"/><strong>Professional certifications</strong><span>Prepare for an exam with practice questions.</span></Link>
      <Link href="/your-space"><DirectoryDrawing scene="book"/><strong>Continue my work</strong><span>Reopen a book, a note or a study session.</span></Link>
    </nav>
  }/>;
}
