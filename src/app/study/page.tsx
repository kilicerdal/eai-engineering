import "./directory-print.css";
import InstrumentIcon from "@/components/InstrumentIcon";
import Link from "next/link";
import StudyHome from "./StudyHome";
import {publicPageMetadata} from "@/lib/public-metadata";
export const metadata=publicPageMetadata("/study","dAI Learning Studio | Explore what you don’t yet know","Explore ideas with an AI tutor, study your own materials, and build understanding through focused practice.");

export default function Page(){
  return <StudyHome entrance={
    <nav className="studio-start-choices" aria-label="Choose your next step">
      <a href="#learning-rooms"><InstrumentIcon ink mark="compass"/><strong>Explore an idea</strong><span>Choose a book, artwork, discovery or Nobel story.</span></a>
      <Link href="/study/tutor"><InstrumentIcon ink mark="voice"/><strong className="question-pair">Work through a question</strong><span>Get help understanding an idea or solving a problem.</span></Link>
      <Link href="/study/certifications"><InstrumentIcon ink mark="study"/><strong>Professional certifications</strong><span>Prepare for an exam such as AWS Cloud Practitioner.</span></Link>
      <Link href="/your-space"><InstrumentIcon ink mark="bookmark"/><strong>Continue my work</strong><span>Return to saved sessions, notes and places.</span></Link>
    </nav>
  }/>;
}
