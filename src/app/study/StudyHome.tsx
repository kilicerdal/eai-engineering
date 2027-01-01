
import type {ReactNode} from "react";
import {TopicEntrance} from "@/components/StudioSearch";
import QuietChapter from "@/components/QuietChapter";
import StudyGuide from "@/components/StudyGuide";
import { accountConfigured } from "@/lib/study-account";
import SharedAIChat from "@/components/SharedAIChat";
import LearningHome from "@/components/LearningHome";
import GoalLearning from "@/components/GoalLearning";
import ExamPreparation from "@/components/ExamPreparation";
import Link from "next/link";
import Image from "next/image";
import StudySubjectLink from "@/components/StudySubjectLink";
function WorkshopSketch({ pen }: { pen: boolean }) {
  return <svg className="workshop-sketch" aria-hidden="true" viewBox="0 0 72 70" width="66" height="64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {pen ? <g transform="rotate(37 36 36)">
      <path d="M30 35V9q6-5 12 0v26l-2 3 4 6-8 23-8-23 4-6ZM30 32h12m-12 3h12m-10 3h8m-4 29V48m0-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"/>
      <path strokeWidth=".65" d="M32 10v20m2-21v21m6-21v21m-8 12-2 3 4 13m6-16 2 3-4 13M19 65q9-9 17 2"/>
    </g> : <g transform="rotate(-12 34 33)">
      <path d="M18 6h27l10 11v39H18zM45 6v11h10M18 12h-6v50h36v-6M24 24h23m-23 5h16m-16 4h22"/>
      <path strokeWidth=".65" d="M21 10h21m-21 2h19M22 40h28v12H22zM22 52l10-8 6 5 5-4 7 7M14 59h32M15 15v42m5 0h32M47 10v5h5"/>
    </g>}
    <path opacity=".5" strokeWidth=".7" d="M6 61l59-8M21 66l37-7M40 66l25-6"/>
  </svg>;
}
import StudyGlyph from "@/components/StudyGlyph";
import StudioAtlas from "@/components/StudioAtlas";
import {artPaintings} from "@/lib/art/collection";
import StudyResumeShortcut from "@/components/StudyResumeShortcut";
import LearningResources from "@/components/LearningResources";
import StudyNavigation from "@/components/StudyNavigation";

const subjects = [
  {
    icon: "🧮",
    name: "Mathematics",
    mode: "math",
    description: "Algebra, calculus, statistics, and problem solving.",
  },
  {
    icon: "🧬",
    name: "Science",
    mode: "science",
    description: "Biology, chemistry, physics, and scientific concepts.",
  },
  {
    icon: "✍️",
    name: "Writing Studio",
    mode: "writing",
    description: "Essays, research papers, editing, and writing guidance.",
  },
  {
    icon: "📚",
    name: "History & Humanities",
    mode: "history",
    description: "History, literature, philosophy, and critical analysis.",
  },
  {
    icon: "💻",
    name: "Computer Science",
    mode: "coding",
    description: "Programming, algorithms, and computer science.",
  },
  {
    icon: "⚙️",
    name: "Professional & Technical",
    mode: "engineering",
    description: "Cloud architecture, test automation, AI systems, and interview practice.",
  },

];

export default function StudyPage({entrance}:{entrance:ReactNode}) {
  return (
    <main className="studio-home">
      <section className="studio-hero" aria-labelledby="studio-title">
        <div className="horizon">
          <picture>
            <source media="(min-width: 1000px)" srcSet="/atelier/observatory.webp"/>
            <Image src="/images/study/library-horizon.webp" alt="" fill fetchPriority="high" sizes="100vw" className="studio-hero-image" />
          </picture>
          <div className="celestial-light" />
          <div className="window-study" aria-hidden="true"/>
          <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" aria-hidden="true">
            <g className="star-field" fill="#fff0c7" stroke="none">
              {Array.from({length:64},(_,i)=><circle key={i} cx={i*151%281-140} cy={i*87%185-116} r={i%8===0?1.1:.5}/>)}
            </g>
            <circle r="188" strokeWidth=".45" />
            <circle r="183" strokeWidth="5" pathLength="180" strokeDasharray=".09 .91"/>
            <circle r="178" strokeWidth=".5" pathLength="360" strokeDasharray="63 27" />
            <path d="M-198 0h28M170 0h28M0-198v28M0 170v28"/>
            <g transform="rotate(-28)">
              <ellipse rx="198" ry="67" strokeWidth=".5"/>
              <circle cx="198" r="2" fill="currentColor"/><circle cx="-198" r="4" fill="#edd194"/>
            </g>
          </svg>
        </div>
        <div className="studio-hero-shade" />
        <StudyNavigation overlay />
        <div className="studio-hero-copy">
          <p className="studio-eyebrow">THE ART OF UNDERSTANDING</p>
          <h1 id="studio-title">Explore what <span>you<br className="studio-desktop-break" /> <em>don’t</em></span> <em>yet <i>know.</i></em></h1>
          <p className="studio-hero-subtitle">Ask questions. Study your sources. Put ideas into practice.</p>
          <div className="studio-actions">
            <StudyResumeShortcut art={artPaintings.map(({id,title,thumbnail,contentNote})=>({id,title,image:contentNote?undefined:thumbnail||undefined}))} />
            <StudioAtlas/>
          </div>
          <details className="studio-intro-details"><summary>What can I do here?</summary><p className="studio-hero-description">Work through a question with your AI tutor, learn from your own materials, or build a focused study plan.</p></details>
          <p className="studio-hero-note">No account needed · {accountConfigured ? <Link href="/study/account">Optional account saving →</Link> : "Your work stays in this browser"}</p>
        </div>
      </section>
      {entrance}
      <TopicEntrance/>
      <nav id="learning-rooms" tabIndex={-1} className="quiet-rooms" aria-label="Choose a learning room">{[
        {title:'Read, look and discover',rooms:[['Reading Room','Find a book and settle in.','/study/reading'],['Art Room','Look closely at one work and understand a choice the artist made.','/study/art'],['Curiosity Room','Follow one surprising claim back to its evidence.','/study/curiosity'],['Nobel Stories','See what the award recognized and what its citation leaves out.','/study/nobel']]},
        {title:'Understand and practice',rooms:[['AI Tutor','Leave with a clearer next step on your question.','/study/tutor'],['SAT & PSAT','Work through a reading, writing or math question.','/study/exams'],['Certification Studio','Try an AWS Cloud Practitioner question and check your reasoning.','/study/certifications']]},
        {title:'Work with your own ideas',rooms:[['Your materials','Start with a source. Mark the passage that matters and return to it as you work.','/study/materials'],['Writing Studio','Develop a first draft, review its structure and compare revisions.','/study/writing']]}
      ].map(({title,rooms},index)=><section key={title}>
        <div className="shelf-scene">
          <Image src="/atelier/panorama.webp" alt="" fill sizes="(max-width:760px) 150vw, 100vw" />
          <span aria-hidden="true">0{index+1}　/　{["Collections","Practice","Workshop"][index]}</span>
        </div>
        <h2>{title}</h2>
        <div>{rooms.map(([name,detail,href])=><Link key={href} href={href}>{index===2&&<WorkshopSketch pen={href==="/study/writing"}/>}<strong>{name} <span aria-hidden="true">→</span></strong><span className="quiet-room-outcome">{detail}</span></Link>)}</div></section>)}</nav>
      <QuietChapter title="Your learning and plans" description="Sessions, plans and exam preparation"><LearningHome/><GoalLearning/><ExamPreparation/></QuietChapter>
      <QuietChapter title="Ask your Tutor here" description="The full embedded workspace, including your existing sessions"><SharedAIChat/></QuietChapter>
      <QuietChapter title="More ways to learn" description="Your library, reading resources and subject shortcuts"><p className="ri-related"><Link href="/engineering/release-intelligence#decision">Practice a release decision · Can two passing tests miss a defect? →</Link></p><LearningResources/>
      <section id="explore" className="studio-explore">
        <div className="studio-section-title"><div><p className="studio-eyebrow">CHOOSE A SUBJECT</p><h2>Explore by subject.</h2></div><p>Across subjects.<br />At your pace.</p></div>
        <StudyGuide section="Explore subjects">Pick a subject to set the tutor’s focus, then type your question. Writing opens a separate workspace where you can draft and revise an essay.</StudyGuide><div className="studio-subjects" aria-label="Explore learning subjects">
          <svg className="studio-orbit-lines" viewBox="0 0 1100 420" fill="none" aria-hidden="true"><ellipse cx="550" cy="210" rx="405" ry="145"/><ellipse cx="550" cy="210" rx="310" ry="108"/><ellipse cx="550" cy="210" rx="185" ry="70"/><ellipse cx="550" cy="210" rx="440" ry="90" transform="rotate(-10 550 210)"/><path d="M100 210H1000M550 45V375"/><circle cx="550" cy="210" r="39"/><circle cx="550" cy="210" r="53"/><circle cx="372" cy="151" r="3"/><circle cx="735" cy="245" r="4"/><circle cx="816" cy="134" r="2"/><circle cx="250" cy="259" r="3"/></svg>
          <div className="studio-orbit-core" aria-hidden="true"><StudyGlyph kind="general"/><span>dAI</span></div>
          {subjects.map((subject) => (
            <StudySubjectLink key={subject.name} mode={subject.mode} description={subject.description} label={subject.mode === "engineering" ? "Engineering" : subject.mode === "history" ? "History" : subject.mode === "writing" ? "Writing" : subject.name}>
              <span className="studio-subject-glyph"><StudyGlyph kind={subject.mode}/></span>
              <span className="studio-subject-label">{subject.mode === "engineering" ? "Engineering" : subject.mode === "history" ? "History" : subject.mode === "writing" ? "Writing" : subject.name}</span>
              <span className="studio-subject-arrow" aria-hidden="true">→</span>
            </StudySubjectLink>
          ))}
        </div>

      </section>


    
      </QuietChapter>
      <div className="studio-footer">
        <div className="studio-footer-statement"><p>Ask a better question.<br/>Build a clearer understanding.</p><div id="back-to-study"/><span>dAI Learning Studio · From eAI Engineering</span></div><nav aria-label="Learning Studio footer"><Link href="/">eAI Engineering</Link><Link href="/study/privacy">Privacy & saved learning</Link><span>Need a hand?{" "}
        <a
          href="mailto:support@eai.engineering"
          className="font-medium text-cyan-400 hover:underline"
        >
          Contact support
        </a></span></nav>
      </div>

</main>
  );
}
