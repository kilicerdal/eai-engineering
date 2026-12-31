import InstrumentIcon from "./InstrumentIcon";
import ContactEmail from "./ContactEmail";
import Link from "next/link";

const email = "hello@eai.engineering";
const conversations = [
  {
    title: "Engineering challenges",
    detail: "A test that misses a failure or an AI result you can’t explain.",
    subject: "Engineering challenge | eAI",
    body: "What I expected\n\nWhat happened instead\n\nWhat I’ve tried\n",
    engraving: "dividers",
  },
  {
    title: "Collaborations",
    detail: "An experiment to design together or a result to reproduce.",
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
        <p className="atlas-eyebrow">LET’S CONNECT</p>
        <h2 id="contact-desk-title">A worthwhile question<br /> starts a <em>conversation.</em></h2>
        <p>Choose a topic to open a draft in your email app.</p>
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
        <ContactEmail email={email} />
        <p className="contact-desk-note">Review the draft in your email app before sending.</p>
        <Link className="contact-desk-proof" href="/engineering">Explore the engineering work <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </section>;
}
