"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { searchStudio } from "@/lib/engineering-search";

type Route = {
  title: string;
  group: string;
  href: string;
  minutes: number;
  level: string;
  prerequisites: string;
  outcome: string;
  skills: string[];
  repo?: string;
  exerciseHref?: string;
  codeMap: string[];
  sourceLinks?: { label: string; href: string; description: string }[];
  exercise: string;
};

const routes: Route[] = [
  {
    title: "Playwright AI Automation",
    group: "Quality Engineering",
    href: "/engineering/order-once",
    minutes: 12,
    level: "Comfortable with APIs and automated tests",
    prerequisites: "No setup for the recorded case. A local rerun needs the pinned checkout, Node.js 22+ and PostgreSQL.",
    outcome: "Explain why retry correctness must be checked through persisted order identity and inventory, not response status alone.",
    skills: ["API testing", "idempotency", "database assertions", "fault injection"],
    repo: "https://github.com/kilicerdal/playwright-ai-automation",
    exerciseHref: "/engineering/lab?case=order-once#lab-workspace",
    codeMap: ["Start with the repository README and its stated runtime requirements.", "Find the checkout retry and idempotency tests; note what the assertions observe.", "Trace the request key to the persisted order and inventory checks.", "Compare the test with the captured healthy and injected-fault records."],
    sourceLinks: [
      { label: "Checkout implementation · src/db/store.ts", href: "https://github.com/kilicerdal/playwright-ai-automation/blob/dbcbb6e2a773a37b1325af4f8a58bdd89369cc02/src/db/store.ts#L239", description: "Customer lock, key lookup, payload comparison, and transactional writes." },
      { label: "Database constraint · migrations/001_commerce.sql", href: "https://github.com/kilicerdal/playwright-ai-automation/blob/dbcbb6e2a773a37b1325af4f8a58bdd89369cc02/migrations/001_commerce.sql", description: "The stored operation key is unique within its customer." },
      { label: "Concurrent retry regression · tests/postgres/commerce.spec.ts", href: "https://github.com/kilicerdal/playwright-ai-automation/blob/dbcbb6e2a773a37b1325af4f8a58bdd89369cc02/tests/postgres/commerce.spec.ts#L128", description: "Three same-key submissions produce one creation and two replays." },
      { label: "Independent expected-result model · src/journeys/model.ts", href: "https://github.com/kilicerdal/playwright-ai-automation/blob/dbcbb6e2a773a37b1325af4f8a58bdd89369cc02/src/journeys/model.ts", description: "Expected outcomes are derived without importing application or store code." },
    ],
    exercise: "Change the retry payload in a test idea. Decide whether the contract should replay, conflict, or create a new operation, and explain why.",
  },
  {
    title: "AI Healthcare Quality Platform",
    group: "Healthcare",
    href: "/engineering/claim-twice",
    minutes: 12,
    level: "Comfortable with APIs, persistence, or message queues",
    prerequisites: "The public story is a recorded synthetic case. A local rerun needs its documented checkout and local dependencies.",
    outcome: "Distinguish storing a claim from acknowledging its queue message, and explain safe redelivery when content changes.",
    skills: ["message redelivery", "deduplication", "API and database testing", "synthetic integrations"],
    repo: "https://github.com/kilicerdal/ai-healthcare-quality-platform",
    exerciseHref: "/engineering/lab?case=claim-twice#lab-workspace",
    codeMap: ["Read the README for the local setup and the S3/SQS simulation boundary.", "Locate the ingestion and acknowledgement path described by the case.", "Find tests for repeated delivery and changed content under the same identity.", "Compare stored state with the dated capture; do not treat simulated services as live AWS."],
    sourceLinks: [
      { label: "Claim API and atomic upsert · app/server.js", href: "https://github.com/kilicerdal/ai-healthcare-quality-platform/blob/b175a55d882658583e617a95b4a8631b87fd069a/app/server.js", description: "Request hashing, replay responses, and changed-content conflicts." },
      { label: "Queue acknowledgement · app/sqsClaimsProcessor.js", href: "https://github.com/kilicerdal/ai-healthcare-quality-platform/blob/b175a55d882658583e617a95b4a8631b87fd069a/app/sqsClaimsProcessor.js", description: "Processing occurs before acknowledgement; failures remain visible." },
      { label: "Database uniqueness · docker/init.sql", href: "https://github.com/kilicerdal/ai-healthcare-quality-platform/blob/b175a55d882658583e617a95b4a8631b87fd069a/docker/init.sql", description: "The unique constraint protects the idempotency key." },
      { label: "Redelivery regression · tests/integration/queueFailures.spec.js", href: "https://github.com/kilicerdal/ai-healthcare-quality-platform/blob/b175a55d882658583e617a95b4a8631b87fd069a/tests/integration/queueFailures.spec.js", description: "Acknowledgement loss, changed content, and later valid messages." },
    ],
    exercise: "Write a test for acknowledgement failing after persistence. State which record must survive the retry and what a changed payload should do.",
  },
  {
    title: "SettlementLab",
    group: "Financial Systems",
    href: "/engineering/settlementlab",
    minutes: 15,
    level: "Comfortable with workflows and business rules",
    prerequisites: "The simulator is available in the browser. Its balances and identities are synthetic; it is not production banking software.",
    outcome: "Describe independent matching, maker/checker review, shared synthetic balances, and the boundary around AI explanations.",
    skills: ["reconciliation", "maker/checker", "independent assertions", "recovery"],
    repo: "https://github.com/kilicerdal/settlementlab",
    exerciseHref: "/engineering/lab?case=settlementlab#lab-workspace",
    codeMap: ["Begin with the README and the documented simulator workflow.", "Trace instruction creation, independent matching, approval, and settlement as separate stages.", "Inspect the assurance target and how its expected result is obtained independently.", "Compare the healthy control and seeded fault; note the simulator and version boundaries."],
    sourceLinks: [
      { label: "Engineering decisions · docs/decisions/README.md", href: "https://github.com/kilicerdal/settlementlab/blob/774522de8f8e50078269f62fc4e502e7fd477da2/docs/decisions/README.md", description: "Documented choices, alternatives, and trade-offs." },
      { label: "Pinned V4.1 source tree", href: "https://github.com/kilicerdal/settlementlab/tree/774522de8f8e50078269f62fc4e502e7fd477da2", description: "Browse core, workflow, persistence, adapters, assurance, and tests at the capture commit." },
    ],
    exercise: "Propose one mismatch that should stop settlement. Identify the independent evidence and human action needed before recovery.",
  },
  {
    title: "AI Agent Reliability Lab",
    group: "AI Systems",
    href: "/engineering/agent-reliability-lab",
    minutes: 15,
    level: "Comfortable with evaluation or tool-using AI concepts",
    prerequisites: "The public viewer replays captured synthetic results. It does not run an agent or restart a service.",
    outcome: "Explain how evaluation evidence, scoped tools, and operator approval constrain an incident investigator.",
    skills: ["agent evaluation", "tool scope", "human approval", "auditability"],
    repo: "https://github.com/kilicerdal/agent-reliability-lab",
    codeMap: ["Read the README for the evaluation scope and supported environment.", "Locate the incident fixtures and identify which examples are held out.", "Follow a diagnosis to its evidence references and permitted tool actions.", "Inspect the approval and audit path; distinguish a recorded viewer from live execution."],
    sourceLinks: [
      { label: "Tagged V4.2.0 source tree", href: "https://github.com/kilicerdal/agent-reliability-lab/tree/v4.2.0", description: "Browse the source associated with the published capture; this site replays records and does not run the agent." },
    ],
    exercise: "Name an action the agent may propose but should not execute by itself. Specify the evidence and approval that should precede it.",
  },
  {
    title: "Healthcare Quality Lab",
    group: "AI Systems",
    href: "/engineering/private-lab",
    minutes: 10,
    level: "Useful for anyone reviewing AI-generated tests",
    prerequisites: "This page is an authored synthetic design illustration, not a captured repository run or clinical rule.",
    outcome: "Separate a generated test proposal from an independently authored expectation and a human acceptance decision.",
    skills: ["AI-assisted test review", "independent contracts", "boundary testing", "human review"],
    repo: "https://github.com/kilicerdal/healthcare-quality-lab",
    exerciseHref: "/engineering/lab?case=generated-test#lab-workspace",
    codeMap: ["Read the public repository README for the actual lab and its recorded artifacts.", "Keep the public repository separate from this website’s authored illustration.", "In the illustration, follow proposal → independent comparison → disagreement → review.", "Check whether any claim is backed by a repository capture or is only a teaching example."],
    sourceLinks: [
      { label: "Healthcare Quality Lab · public repository", href: "https://github.com/kilicerdal/healthcare-quality-lab/tree/v8.1.0", description: "Open the separately versioned project. The website illustration is not a repository execution." },
    ],
    exercise: "Write a small boundary contract and examples below, within, and above its allowed range. Independently check each expected result.",
  },
  {
    title: "AI Engineering Lab",
    group: "AI Systems",
    href: "/engineering/lab",
    minutes: 10,
    level: "Beginner-friendly; no model setup required for guided cases",
    prerequisites: "Guided investigations use published synthetic evidence. Optional AI features and their data boundaries are described in the lab.",
    outcome: "Separate observation, interpretation, missing evidence, and the next check when investigating an engineering question.",
    skills: ["failure investigation", "test planning", "requirements review", "evidence-based reasoning"],
    codeMap: ["Start with a guided investigation and predict the outcome before opening evidence.", "Record what the source establishes separately from your explanation.", "Use the requirements or trade-off workspace for a new synthetic example.", "Export or save your notes in the browser and inspect the lab’s privacy explanation."],
    exerciseHref: "/engineering/lab?view=requirements#lab-workspace",
    exercise: "Use the investigation method on one requirement: identify an observation, one interpretation, missing evidence, and a test that could distinguish explanations.",
  },
];

const concepts = [
  { id: "idempotency", term: "Idempotency", text: "A repeated operation with the same identity produces the same durable business result instead of applying the effect twice.", href: "/engineering/order-once#business-outcomes", tags: "retry duplicate checkout request" },
  { id: "redelivery", term: "At-least-once delivery", text: "A message may be delivered again when acknowledgement is uncertain. The consumer needs a deliberate duplicate-handling rule.", href: "/engineering/claim-twice#delivery", tags: "queue acknowledgement claims duplicate" },
  { id: "deduplication", term: "Deduplication", text: "Recognizing a repeated identity and deciding whether its content still matches the original operation.", href: "/engineering/claim-twice", tags: "same content changed payload identity" },
  { id: "mutation", term: "Mutation testing", text: "Deliberately changing behavior to check whether tests detect a meaningful defect. A detected seeded mutation demonstrates that case, not universal defect detection.", href: "/engineering/order-once#evidence", tags: "fault injection seeded defect tests" },
  { id: "independent-check", term: "Independent expectation", text: "An expected result derived separately from the implementation under review, reducing the chance that both share the same faulty assumption.", href: "/engineering/settlementlab#reuse-v26", tags: "oracle assertion collateral contract" },
  { id: "maker-checker", term: "Maker/checker", text: "A control that separates preparing an instruction from reviewing or approving it, so one actor does not silently perform both roles.", href: "/engineering/settlementlab", tags: "approval separation financial" },
  { id: "abstention", term: "Abstention", text: "A system’s deliberate choice to withhold an answer or action when its evidence or confidence does not meet the stated criteria.", href: "/engineering/agent-reliability-lab", tags: "uncertainty refusal AI" },
  { id: "evidence-boundary", term: "Evidence boundary", text: "The line between what an artifact directly supports and what would require a different test, source, environment, or independent review.", href: "/engineering#projects", tags: "limitations provenance captured synthetic" },
  { id: "synthetic", term: "Synthetic data", text: "Purpose-built example data that does not represent a real customer or production transaction. It supports demonstration, not production-performance claims.", href: "/engineering/lab", tags: "privacy example demonstration" },
  { id: "human-approval", term: "Human approval gate", text: "A defined point where a person reviews evidence and explicitly authorizes a consequential action that an assistant may only recommend.", href: "/engineering/agent-reliability-lab", tags: "operator restart authorization agent" },
];

const roles = [
  { id: "reader", title: "I’m new to the Studio", description: "Take the short tour, then choose a case that interests you.", href: "/engineering/tour", routes: ["Playwright AI Automation", "AI Healthcare Quality Platform", "SettlementLab"] },
  { id: "quality", title: "I work in quality engineering", description: "Start with test evidence, retries, or queue redelivery.", href: "/engineering/order-once", routes: ["Playwright AI Automation", "AI Healthcare Quality Platform", "SettlementLab"] },
  { id: "ai", title: "I build or evaluate AI systems", description: "Follow tool boundaries, independent expectations, and human review.", href: "/engineering/agent-reliability-lab", routes: ["AI Agent Reliability Lab", "Healthcare Quality Lab", "AI Engineering Lab"] },
];

const searchItems = [
  ...routes.map((route) => ({ title: route.title, type: "Project route", description: route.outcome, href: route.href, keywords: `${route.group} ${route.skills.join(" ")} ${route.level}` })),
  ...concepts.map((concept) => ({ title: concept.term, type: "Engineering concept", description: concept.text, href: `#concept-${concept.id}`, keywords: concept.tags })),
  { title: "The order that should happen only once", type: "Recorded case study", description: "Compare healthy checkout replay with an injected duplicate-order defect.", href: "/engineering/order-once", keywords: "checkout duplicate retry idempotency PostgreSQL order" },
  { title: "The claim that arrived twice", type: "Recorded case study", description: "Follow persistence, acknowledgement loss, redelivery, and changed-content conflict.", href: "/engineering/claim-twice", keywords: "healthcare claim queue SQS redelivery deduplication" },
  { title: "SettlementLab matching and approval", type: "Recorded case study", description: "Inspect independent matching, maker/checker review, and synthetic settlement evidence.", href: "/engineering/settlementlab", keywords: "settlement trade matching collateral maker checker" },
  { title: "AI Agent Reliability Lab", type: "Recorded case study", description: "Review held-out evaluation evidence, scoped tools, and operator approval.", href: "/engineering/agent-reliability-lab", keywords: "agent reliability evaluation abstention tool scope approval" },
  { title: "Healthcare Quality Lab illustration", type: "Design example", description: "Separate an authored synthetic teaching example from the public project repository and its evidence.", href: "/engineering/private-lab", keywords: "healthcare generated tests independent expectation synthetic illustration" },
  { title: "AI Engineering Lab", type: "Interactive tool", description: "Explore the current investigation, test-planning, and requirements tools. No benchmark is claimed.", href: "/engineering/lab", keywords: "engineering investigation test planning requirements tradeoffs" },
  { title: "Investigation Lab", type: "Interactive tool", description: "Separate what was observed from interpretation, missing evidence, and a useful next check.", href: "/engineering/lab", keywords: "investigate evidence notebook test planning requirements trade-offs" },
  { title: "Practice a small case", type: "Practice tool", description: "Work through a short engineering case at your own pace.", href: "/engineering/practice", keywords: "exercise practice learning" },
  { title: "Independent reader review guide", type: "Review resource", description: "A prepared guide for an uncoached cold read. It has not itself been completed by an independent reviewer.", href: "/engineering/review-guide", keywords: "usability feedback review human visitor" },
];

function downloadBrief(route: Route) {
  const body = [
    `# ${route.title} · Engineering Studio practice brief`,
    "",
    `Suggested time: ${route.minutes} minutes · ${route.level}`,
    "",
    `Prerequisites: ${route.prerequisites}`,
    "",
    `Learning outcome: ${route.outcome}`,
    "",
    `Skills: ${route.skills.join(", ")}`,
    "",
    "## Reading route",
    ...route.codeMap.map((step, index) => `${index + 1}. ${step}`),
    "",
    "## Try it",
    route.exercise,
    "",
    "## Keep the scope clear",
    "Record what you directly observed, what you inferred, and what evidence is still missing. Follow the linked case for its exact limitations.",
  ].join("\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/markdown;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${route.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-practice-brief.md`;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function EngineeringLearningGuide() {
  const [term,setTerm]=useState("");
  const matches=concepts.filter(c=>(c.term+" "+c.text+" "+c.tags).toLowerCase().includes(term.trim().toLowerCase()));
  const [expanded, setExpanded] = useState(false);
  const [path, setPath] = useState(0);
  const [query, setQuery] = useState("");
  const [activeRole, setActiveRole] = useState("reader");
  const [message, setMessage] = useState("");
  const filtered = useMemo(() => searchStudio(searchItems, query), [query]);
  const role = roles.find((item) => item.id === activeRole) ?? roles[0];

  async function copyLink(href: string) {
    const fullUrl = `${window.location.origin}${href}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setMessage("Link copied. You can share it with the current page section.");
    } catch {
      setMessage(`Copy is unavailable here. Share this link: ${fullUrl}`);
    }
  }

  async function copyExercise(route: Route) {
    try {
      await navigator.clipboard.writeText(route.exercise);
      setMessage(`${route.title} exercise prompt copied.`);
    } catch {
      setMessage(`Copy is unavailable here. Open ${route.title} to use its exercise prompt.`);
    }
  }

  return (
    <section className="studio-guide" id="start-here" aria-labelledby="studio-guide-title">
      <div className="studio-guide-heading">
        <div>
          <p className="atlas-eyebrow">START HERE / LEARN THE WORK</p>
          <h2 id="studio-guide-title">Find a useful route through the Studio.</h2>
          <p>Choose a goal, search projects and concepts, or follow a short project path. These routes use the existing cases and tools.</p>
        </div>
        <Link className="studio-guide-tour" href="/engineering/tour">Open the five-minute tour →</Link>
      </div>

      <div className="studio-guide-grid">
        <section className="studio-guide-search" aria-labelledby="studio-search-title">
          <h3 id="studio-search-title">Search projects, tools, and concepts</h3>
          <label htmlFor="studio-search">Search the Engineering Studio</label>
          <input id="studio-search" type="search" maxLength={120} value={query} onChange={(event) => {setExpanded(false);setQuery(event.target.value);}} placeholder="Try “retry”, “approval”, or “AI”" aria-describedby="studio-search-help studio-search-status" />
          <p id="studio-search-help">Search titles, project skills, and definitions. Words can appear in any order.</p>
          <p className="studio-guide-status" id="studio-search-status" role="status" aria-live="polite">{query.trim() ? `${filtered.length} matching ${filtered.length === 1 ? "result" : "results"}${filtered.length > 8 && !expanded ? " · showing the first eight" : ""}` : "Search when you have a question in mind."}</p>
          {query.trim() && filtered.length > 0 && <>{filtered.length > 8 && <button type="button" aria-expanded={expanded} aria-controls="studio-matches" onClick={()=>setExpanded(!expanded)}>{expanded ? "Show first eight" : `Show all ${filtered.length} results`}</button>}
          <ul id="studio-matches" className="studio-search-results">{(expanded ? filtered : filtered.slice(0, 8)).map((item) => <li key={`${item.type}-${item.title}`}><Link href={item.href} onClick={()=>{
            if(item.href.startsWith("#concept-")){
              setTerm("");
              const panel=document.querySelector<HTMLDetailsElement>(".studio-concepts")?.closest("details");
              if(panel) panel.open=true;
              requestAnimationFrame(()=>document.getElementById(item.href.slice(1))?.scrollIntoView({block:"center"}));
            }
          }}><span>{item.type}</span><strong>{item.title}</strong><small>{item.description}</small></Link></li>)}</ul></>}
          {query.trim() && filtered.length === 0 && <div className="studio-search-empty"><strong>No matches yet.</strong><p>Try a broader term such as “test,” “evidence,” or “AI.” You can also browse all <Link href="/engineering/projects">projects</Link> or open the <Link href="/engineering/lab">Investigation Lab</Link>.</p></div>}
        </section>

        <section className="studio-guide-roles" aria-labelledby="studio-role-title">
          <h3 id="studio-role-title">Choose your starting point</h3>
          <div className="studio-role-options" role="group" aria-label="Choose an Engineering Studio route">
            {roles.map((item) => <button key={item.id} type="button" aria-pressed={activeRole === item.id} onClick={() => setActiveRole(item.id)}>{item.title}</button>)}
          </div>
          <div className="studio-role-result" aria-live="polite">
            <p>{role.description}</p>
            <p className="studio-small-label">SUGGESTED ROUTE</p>
            <ol>{role.routes.map((name) => { const route = routes.find((item) => item.title === name); return <li key={name}>{route ? <Link href={route.href}>{name}</Link> : name}</li>; })}</ol>
            <Link href={role.href}>Start this route →</Link>
          </div>
        </section>
      </div>

      <details className="ek-drawer"><summary>Project reading paths and exercises</summary><section className="studio-learning-routes" aria-labelledby="learning-routes-title">
        <div className="studio-learning-title"><div><p className="atlas-eyebrow">PROJECT READING PATHS</p><h3 id="learning-routes-title">A clear route through each project.</h3></div><Link href="/engineering/projects">Browse the directory →</Link></div>
        <label>Choose a reading path <select value={path} onChange={event=>setPath(Number(event.target.value))}>{routes.map((route,index)=><option key={route.title} value={index}>{route.title}</option>)}</select></label>
        <div className="studio-route-grid" aria-live="polite">
          {routes.slice(path,path+1).map((route) => <article className="studio-route-card" key={route.title}>
            <p className="studio-small-label">{route.group} · ABOUT {route.minutes} MINUTES</p>
            <h4><Link href={route.href}>{route.title}</Link></h4>
            <dl><div><dt>Learning outcome</dt><dd>{route.outcome}</dd></div><div><dt>Starting level</dt><dd>{route.level}</dd></div><div><dt>Before you begin</dt><dd>{route.prerequisites}</dd></div><div><dt>Skills in focus</dt><dd>{route.skills.join(" · ")}</dd></div></dl>
            <details><summary>Code-reading route</summary><ol>{route.codeMap.map((step) => <li key={step}>{step}</li>)}</ol>{route.sourceLinks?.length ? <ul className="studio-source-map">{route.sourceLinks.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a><span>{source.description}</span></li>)}</ul> : route.repo && <p><a href={route.repo} target="_blank" rel="noreferrer">Open public repository to follow the map ↗</a></p>}</details>
            <details><summary>Key terms · quick explanations</summary><ul className="studio-inline-glossary">{concepts.filter((concept) => route.skills.some((skill) => `${concept.term} ${concept.tags}`.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(concept.term.toLowerCase().split(" ")[0]))).slice(0, 4).map((concept) => <li key={concept.id}><details><summary>{concept.term}</summary><p>{concept.text}</p><Link href={concept.href}>See the example in context →</Link></details></li>)}</ul><p>Open these definitions here; the example link is optional.</p></details>
            <details><summary>Try a short exercise</summary><p>{route.exercise}</p></details>
            <div className="studio-route-actions"><Link href={route.href}>Open project →</Link>{route.exerciseHref && <Link href={route.exerciseHref}>Try a guided example →</Link>}<Link href="/engineering/problem">Start with your own question →</Link><button type="button" onClick={() => { downloadBrief(route); setMessage(`${route.title} practice brief downloaded.`); }}>Download practice brief ↓</button><button type="button" onClick={() => void copyExercise(route)}>Copy exercise prompt</button><button type="button" aria-label={`Copy a link to ${route.title}`} onClick={() => void copyLink(route.href)}>Copy project link</button></div>
          </article>)}
        </div>
        <p className="studio-guide-status" role="status" aria-live="polite">{message}</p>
      </section>

      </details><details className="ek-drawer"><summary>Search the engineering glossary</summary><section className="studio-concepts" aria-labelledby="studio-concepts-title">
        <div className="studio-learning-title"><div><p className="atlas-eyebrow">PLAIN-LANGUAGE CONCEPTS</p><h3 id="studio-concepts-title">A small index for the terms used here.</h3></div><p>Definitions describe how the term is used in this Studio; open the linked case for its context and limits.</p></div>
        <label>Find a term<input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder="Try retry or evidence"/></label>
        {term && <p role="status">{matches.length ? matches.length+" matching terms" : "No matching terms."} <button type="button" onClick={()=>setTerm("")}>Clear search</button></p>}
        <div className="studio-concept-grid">{matches.map((concept) => <article id={`concept-${concept.id}`} key={concept.id}><h4>{concept.term}</h4><p>{concept.text}</p><Link href={concept.href}>See it in a project →</Link></article>)}</div>
      </section>

      </details><details className="studio-data-note"><summary>How the Engineering Studio tools handle your work</summary><p>Public case studies and guided records use captured or synthetic examples; they do not execute the project services. Investigation Lab notes are saved in your browser profile and exports are downloaded to your device. If you choose an optional AI action, the text you submit is sent for that request; the Lab explains this beside the relevant controls. Do not enter confidential or identifying information.</p><p><Link href="/engineering/lab">Read the Investigation Lab’s detailed privacy notes →</Link></p></details>

      <div className="studio-guide-footer"><p>Want a paper copy of a route? Open a project brief and use your browser’s print command.</p><button type="button" onClick={() => window.print()}>Print this route guide</button><Link href="/engineering/review-guide">Independent reader review guide →</Link></div>
    </section>
  );
}
