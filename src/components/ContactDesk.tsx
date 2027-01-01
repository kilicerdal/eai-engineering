import InstrumentIcon from "./InstrumentIcon";
import ContactEmail from "./ContactEmail";
import Link from "next/link";

const email = "hello@eai.engineering";
const conversations = [
  {
    title: "Engineering challenges",
    detail: "A passing test that missed a defect, or an AI result you can’t explain.",
    subject: "Engineering challenge | eAI",
    body: "What I expected\n\nWhat happened instead\n\nWhat I’ve tried\n",
    engraving: "dividers",
  },
  {
    title: "Collaborations",
    detail: "Design an experiment together or reproduce a result.",
    subject: "Collaboration | eAI",
    body: "The question we could investigate\n\nWhat I can contribute\n\nHow we might test the idea\n",
    engraving: "linkage",
  },
  {
    title: "Project questions",
    detail: "A decision, a line of code or a gap in the evidence.",
    subject: "Project question | eAI",
    body: "Project or case study\n\nMy question\n\nRelevant passage or link\n",
    engraving: "folio",
  },
] as const;

function draft(subject: string, body: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactDesk() {
  return <section className="contact-desk" id="contact" aria-labelledby="contact-desk-title">
    <div className="contact-desk-inner">
      <div className="contact-desk-invitation">
        <p className="atlas-eyebrow">LET’S CONNECT
          <svg aria-hidden="true" width="122" height="36" viewBox="0 0 122 36" fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M1 28h61c10 0 14-7 9-7-8 0-17 12-6 12 9 0 16-6 21-10"/>
            <path d="M84 26C92 10 100 6 120 2l-9 9-4 1 2 1-9 7-5-1 2 2-12 4Zm-4 4 36-25M93 19l2-6m3 3 2-6m4 2 1-4M90 22l6-1"/>
          </svg></p>
        <h2 id="contact-desk-title">A worthwhile question<br /> starts a <em>conversation.</em></h2>
        <ContactEmail email={email} />
        <p>Choose a topic to review a draft in your email app.</p>
        <p className="contact-desk-prompt">
          <a href={draft("Release Intelligence", "The release decision I’m considering\n\nEvidence I’d like to discuss\n")}>Discuss Release Intelligence ↗</a>
        </p>
      </div>
      <div className="contact-desk-options">
        <div className="contact-desk-topics">
          {conversations.map(item => <a key={item.title} href={draft(item.subject, item.body)}>
            <InstrumentIcon mark={item.engraving}/>
            <div><h3>{item.title}</h3><p>{item.detail}</p></div>
            <span aria-hidden="true">↗</span>
          </a>)}
        </div>
        <Link className="contact-desk-proof" href="/engineering/projects">Explore the engineering work <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </section>;
}
