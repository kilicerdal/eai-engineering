import Link from 'next/link';
import ProjectScreenshot from '../ProjectScreenshot';
import { projectStories } from '@/lib/signature-experience';
import { fieldNotes, showcaseProjects } from '@/lib/main-showcase';

const highlights: Record<string, [string, string]> = {
  playwright: ["200 → 201", "Under the injected fault the retry returned a new order ID."],
  healthcare: ["2 deliveries · 1 claim", "After a lost acknowledgement, the same claim came back with HTTP 201."],
  settlement: ["Balanced · rejected", "Both cash legs changed together. The ledger balanced, but the amount disagreed with the accepted trade."],
  "agent-reliability": ["11/12 → 10/12", "Citation support fell with evidence handoff. The default stayed unchanged."],
};

const previewScope: Record<string, { shows: string; limit: string }> = {
  playwright: {
    shows: 'The case-study cover introduces the repeated-checkout scenario and the tools named for the recorded exercise.',
    limit: 'The cover is an introduction, not the assertion results. Inspect the recorded evidence to assess the behavior.',
  },
  healthcare: {
    shows: 'The case-study cover introduces duplicate claim delivery and a recorded local investigation.',
    limit: 'This cover does not show the underlying claim records or prove correct delivery. Open the evidence for the tested result.',
  },
  settlement: {
    shows: 'The captured settlement dashboard displays a synthetic reconciliation run and its overview indicators.',
    limit: 'A captured dashboard does not establish independent control effectiveness or live financial settlement.',
  },
  'agent-reliability': {
    shows: 'The V4.2 static showcase opens on its V1 recorded worker failure and links to the evaluation, blind review, model comparison, escalation and approval evidence.',
    limit: 'This screenshot is an interface preview. Its scorecards summarize bounded synthetic evidence; they do not establish production reliability or present-day model performance.',
  },
};

export function StartHere() {
  return (
    <section className="main-section main-welcome" aria-labelledby="welcome-title">
      <div className="main-wrap">
        <p className="atlas-eyebrow">START WITH ONE QUESTION</p>
        <h2 id="welcome-title">What brings you here?</h2>
        <p>Choose a starting point. No account or setup required to explore.</p>
        <div className="main-start-grid">
          <Link href="/engineering"><span>01 / BUILD WITH AI</span><h3>Put an idea to work.</h3><p>Inspect engineering projects, try a tool, or investigate a failure.</p><b>Explore Engineering Studio →</b></Link>
          <Link href="/study"><span>02 / LEARN SOMETHING</span><h3>Follow your curiosity.</h3><p>Read a book, discover something surprising, or ask your AI tutor.</p><b>Enter the Learning Studio →</b></Link>
          <Link href="/study/certifications"><span>03 / PREPARE FOR CERTIFICATION</span><h3>Understand, then practice.</h3><p>AWS, ISTQB, Microsoft &amp; GitHub. Start with one manageable session.</p><b>Choose your path →</b></Link>
        </div>
        <div className="main-tour-invite"><p>Find your own pace, or take a short introduction.</p><Link href="/start">Explore, read or practice ↗</Link><Link href="/engineering/tour">Take the five-minute project tour ↗</Link></div>
        <details><summary>Looking for a specific engineering tool?</summary><div className="main-link-row"><Link href="/engineering#tools">Open the tools workspace →</Link><Link href="/engineering/projects">Browse all projects →</Link><Link href="/engineering/change-story">Follow one public change →</Link><Link href="/your-space">Return to saved work →</Link></div></details>
      </div>
    </section>
  );
}

export function FlagshipProjects() {
  return (
    <section id="engineering" className="main-section main-flagships" aria-labelledby="flagship-title">
      <div className="main-wrap">
        <p className="atlas-eyebrow">eAI ENGINEERING STUDIO / SELECTED WORK</p>
        <div className="main-heading"><h2 id="flagship-title">Engineering you can inspect.</h2><p>Four systems. Four promises worth testing. Each story opens the implementation, evidence and trade-offs.</p></div>
        <div className="home-professional-intro">
          <p><strong>Erdal Kilic</strong> · Senior SDET / QA Automation Engineer</p>
          <p>Explore API, database and browser testing, controlled faults, and reproducible engineering evidence.</p>
          <div><Link href="/engineering/tour">Take the five-minute project tour →</Link><a href="#contact">Contact Erdal →</a><Link href="/engineering/agent-reliability-lab">Explore AI Agent Reliability Lab →</Link></div>
        </div>
        <div className="main-project-grid">
          {showcaseProjects.slice(0, 4).map((project) => (
            <article className={`main-project${project.id === 'agent-reliability' ? ' main-project-featured' : ''}`} key={project.id}>
              <div className="main-project-copy">
                <p className="atlas-eyebrow">{project.group}</p>
                <h3><Link href={project.href}>{project.question}</Link></h3>
                <div className="project-result">
                  <span>Recorded · Synthetic</span>
                  <strong>{highlights[project.id][0]}</strong>
                  <p>{highlights[project.id][1]}</p>
                </div>
                <Link className="quiet-evidence-link" href={`${project.href}#evidence`}>Inspect tested result →</Link>
                <ProjectScreenshot src={project.image} title={project.title} demonstrates={previewScope[project.id]?.shows} limitation={previewScope[project.id]?.limit} />
                <details className="main-project-story"><summary>Problem, decision, evidence &amp; limitation</summary>
                  {projectStories[project.id as keyof typeof projectStories] && <dl><dt>Problem</dt><dd>{projectStories[project.id as keyof typeof projectStories].problem}</dd><dt>Decision</dt><dd>{projectStories[project.id as keyof typeof projectStories].decision}</dd><dt>Evidence</dt><dd>{projectStories[project.id as keyof typeof projectStories].evidence}</dd><dt>Limitation</dt><dd>{projectStories[project.id as keyof typeof projectStories].limit}</dd></dl>}
                </details>
                <span className="main-small">{project.title} · {project.version}</span>
                {'reviewedOn' in project && project.reviewedOn && <p className="main-small">Release record reviewed {project.reviewedOn} · Synthetic evidence</p>}
                <p className="main-small main-project-context">Recorded synthetic case · Developed with AI assistance</p>
                <Link className="main-project-scope" href={`${project.href}#ownership`}>Evidence, scope &amp; ownership →</Link><Link href={project.href}>Follow the story →</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="main-link-row main-footer-links"><Link href="/engineering/projects">Browse the project directory ↗</Link><Link href="/engineering">Full Studio, walkthroughs &amp; tools ↗</Link></div>
      </div>
    </section>
  );
}

export function FieldNotes({ full = false }: { full?: boolean }) {
  return (
    <section className="main-section main-notes" aria-labelledby="notes-title">
      <div className="main-wrap">
        <p className="atlas-eyebrow">ENGINEERING FIELD NOTES</p>
        {full ? <h1 id="notes-title">The decisions between the lines.</h1> : <h2 id="notes-title">Different systems. Connected ideas.</h2>}
        <p>Short notes by Erdal Kilic, grounded in the public project cases. Follow the linked evidence to examine each example.</p>
        <div className="main-notes-grid">
          {fieldNotes.map((note, index) => (
            <article id={note.id} key={note.id}>
              <span className="atlas-eyebrow">0{index + 1} / {index === 0 ? 'RETRIES' : index === 1 ? 'INDEPENDENT CHECKS' : 'REVIEW GATES'}</span>
              <h3>{note.title}</h3><p>{note.lead}</p>
              {full ? <><h4>The problem</h4><p>{note.problem}</p><h4>The decision</h4><p>{note.decision}</p><h4>The trade-off</h4><p>{note.tradeoff}</p><Link href={note.href}>{note.link} ↗</Link></> : <Link href={`/engineering/field-notes#${note.id}`}>Read the note →</Link>}
            </article>
          ))}
        </div>
        {!full && <Link href="/engineering/field-notes">Open all field notes ↗</Link>}
      </div>
    </section>
  );
}
