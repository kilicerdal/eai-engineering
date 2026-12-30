"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import HeritageRow from "@/components/HeritageRow";
import { atlasRows, atlasEdges, type AtlasFlow } from "@/lib/ai-atlas";

const projectExamples: Record<string, { label: string; href: string; scope: string }> = {
  runtime: { label: "Inspect checkout retry evidence", href: "/engineering/order-once#business-outcomes", scope: "Related application example: repeated requests, concurrent requests, and payload conflicts." },
  evals: { label: "Review the regression source", href: "/engineering/order-once#source", scope: "Related application regression checks; this is not a model evaluation benchmark." },
  traces: { label: "Inspect the claim delivery record", href: "/engineering/claim-twice#evidence", scope: "Recorded synthetic observations from local PostgreSQL and a queue simulation." },
};
const principles = [
  { title: "Explore with purpose", detail: "Begin with a question worth pursuing.", destination: "Ask the engineering assistant", href: "/chat" },
  { title: "Build with care", detail: "Make the implementation and its decisions visible.", destination: "Inspect the Engineering Studio", href: "/engineering" },
  { title: "Learn from evidence", detail: "Follow the outcome, including where the design breaks.", destination: "Explore the recorded case studies", href: "/engineering#case-studies" },
];

const retrieval = [
  ["sources","Start with the captured checkout run and its test assertions."],
  ["retrieve","Find the two responses for the same checkout key."],
  ["rank","Prefer the paired responses over the project summary."],
  ["context","Keep both order IDs and the original retry rule together."],
  ["router","Send the comparison to the explanation step."],
  ["model","Explain why a successful status can conceal a second order."],
  ["checks","Check the explanation against both recorded identities."],
];
const allNodes = atlasRows.flatMap(row => row.nodes);
const filters: { flow: AtlasFlow; title: string }[] = [
  { flow: "all", title: "Full architecture" },
  { flow: "rag", title: "Retrieval path" },
  { flow: "tools", title: "Agent & tools" },
  { flow: "eval", title: "Evaluation loop" },
];

export default function AIPhilosophy() {
  const [flow, setFlow] = useState<AtlasFlow>("all");
  const [selected, setSelected] = useState("context");
  const [paths, setPaths] = useState<string[]>([]);
  const mapRef = useRef<HTMLDivElement>(null);
  const selectedNode = allNodes.find(node => node.id === selected)!;
  const example = projectExamples[selected];

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      void import("./atlas-drawing").then(({mountAtlasDrawing}) => {
        if (!disposed) cleanup = mountAtlasDrawing(map, atlasEdges, setPaths);
      }).catch(() => { /* The accessible HTML diagram remains usable without decorative wires. */ });
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer?.disconnect(); load(); }
    }, {rootMargin:"600px"});
    // A narrow screen can place the nodes below the fold when the visitor opens the panel.
    const panel = map.closest("details");
    const onOpen = () => { if (panel?.open) load(); };
    panel?.addEventListener("toggle", onOpen);
    if (observer) observer.observe(map); else load();
    return () => { disposed = true; panel?.removeEventListener("toggle", onOpen); observer?.disconnect(); cleanup?.(); };
  }, []);

  const inFlow = (id: string) => flow === "all" || allNodes.find(node => node.id === id)!.groups.includes(flow);
  return <section id="about" className="ai-philosophy" aria-labelledby="ai-philosophy-title">
    <div className="backdrop" aria-hidden="true"><Image src="/images/threshold/barcelona-future.webp" alt="" fill sizes="100vw" loading="lazy" /></div>
    <div className="sheet">
      <div className="about-artwork-entry"><HeritageRow scene="orbital-score" caption="The Orbital Score · Painted geometry becomes a future world" imageWidth={1774} imageHeight={887}><div className="intro philosophy-editorial">
        <div className="philosophy-statement"><p className="eyebrow">THE THINKING BEHIND eAI</p><h2 id="ai-philosophy-title">Wonder asks the question.<br /><em>Engineering carries it forward.</em></h2><p className="philosophy-summary">eAI explores how software, automation, and artificial intelligence can turn ambitious questions into useful systems.</p></div>
        <nav className="philosophy-principles" aria-label="Explore the engineering principles">{principles.map((principle, index) => <Link key={principle.title} href={principle.href}><span className="principle-number">0{index + 1}</span><div><h3>{principle.title}</h3><p>{principle.detail}</p><span className="principle-destination">{principle.destination}</span></div><span className="principle-arrow" aria-hidden="true">↗</span></Link>)}</nav>
      </div>
      </HeritageRow></div>
      <div className="main-bio artwork-bio" id="evidence-method"><div className="heritage-row">
        <figure className="engineer-drawing">
          <svg viewBox="0 0 760 500" role="img" aria-label="Sketch of the checkout test. Two deliveries converge on one order. An injected defect creates a second identity.">
            <defs>
              <pattern id="draft-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" stroke="#98bccc" opacity=".17" fill="none"/></pattern>
              <marker id="draft-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#f6c67b"/></marker>
            </defs>
            <rect width="760" height="500" fill="url(#draft-grid)"/>
            <g fill="none" stroke="#b1d2d5" strokeWidth="1.5">
              <path d="M42 42H718V458H42ZM42 106H718M42 410H718M535 410V458"/>
              <path d="M95 213H248V285H95Z M283 192L373 250 283 306 193 250Z" opacity=".16"/>
              <circle cx="355" cy="245" r="58"/><circle cx="355" cy="245" r="66" strokeDasharray="2 6"/>
              <path d="M83 173H214Q251 173 274 208L293 230M83 314H210Q256 314 274 285L293 262M421 245H513" stroke="#f6c67b" strokeWidth="2" markerEnd="url(#draft-arrow)"/>
              <path d="M449 245C471 245 455 353 526 353H645" stroke="#ff9975" strokeWidth="2" strokeDasharray="6 5"/>
              <path d="M519 220V270A72 15 0 0 0 663 270V220M519 220A72 15 0 1 0 663 220A72 15 0 1 0 519 220"/>
              <path d="M571 329L617 375M617 329L571 375" stroke="#ff9975" strokeWidth="3"/>
            </g>
            <g fill="#faf1dd" fontFamily="Georgia,serif" fontSize="24">
              <text x="72" y="84" fontSize="33">Two requests. One order.</text>
              <text x="84" y="161">First request</text><text x="84" y="303">Retry</text>
              <text x="355" y="239" textAnchor="middle">Same</text><text x="355" y="265" textAnchor="middle">key</text>
              <text x="591" y="187" textAnchor="middle">Original ID</text>
              <text x="302" y="375" fill="#ffb79d">Fault · second ID</text>
            </g>
            <g fill="#efd1a1" fontSize="17" fontFamily="monospace" letterSpacing="1.6">
              <text x="560" y="80">FIG. 01 / QA</text><text x="71" y="440">CHECKOUT RETRY   /   SYNTHETIC CASE</text><text x="566" y="440">TEST DESIGN</text>
            </g>
          </svg>
          <figcaption><Link href="/engineering/order-once#evidence">Inspect the recorded test ↗</Link></figcaption>
        </figure><div className="heritage-row-content"><div className="bio-copy"><p className="eyebrow">ABOUT eAI</p><h3>What counts as evidence?</h3><p>A passing checkout request can still create a duplicate order. Each case starts with a promise to a customer, then follows the records that show whether the system kept it.</p><p>In <Link href="/engineering/release-intelligence">Release Intelligence</Link>, follow a rounding error from the written rule to the test that missed it. The examples use synthetic data and distinguish recorded results from interactive simulations.</p><Link href="/engineering/projects">Explore the projects ↗</Link></div></div></div></div><div className="atlas-artwork-entry" id="explore-ai-atlas"><HeritageRow scene="city-in-the-drips" caption="The City in the Drips · Painted gestures become connected systems" imageWidth={1024} imageHeight={1536} reverse><details open className="main-architecture-toggle"><summary>Explore the AI Systems Atlas and design principles</summary><div className="philosophy-bridge"><p className="eyebrow">FROM PRINCIPLE TO SYSTEM DESIGN</p><p>How those principles shape an AI system.</p><span>A conceptual map, with links to related work where demonstrated.</span></div>
      <section className="atlas" aria-labelledby="ai-atlas-title">
        <div className="atlas-head"><div><p className="eyebrow">THE AI SYSTEMS ATLAS</p><h3 id="ai-atlas-title">Intelligence, connected.</h3></div><small>CONCEPTUAL ARCHITECTURE<br />RETRIEVE / REASON / ACT / VERIFY</small></div>
        <div className="filters" role="group" aria-label="Highlight an architecture path">{filters.map(filter => <button key={filter.flow} type="button" aria-pressed={flow === filter.flow} onClick={() => {setFlow(filter.flow);setSelected(filter.flow==="rag"?"sources":filter.flow==="tools"?"tool":filter.flow==="eval"?"evals":"context");}}>{filter.title}</button>)}</div>
        <p className="caption">Select a component to inspect its role. Highlighted paths show conceptual relationships, not live activity.</p>
        <div className="atlas-request">
          <strong>Did a checkout retry create a second order?</strong>
          {flow!=="rag"? <button onClick={()=>{setFlow("rag");setSelected("sources");}}>Trace the retrieval path →</button> :
          <><ol>{retrieval.map(([id],index)=><li key={id}><button aria-pressed={selected===id} onClick={()=>setSelected(id)}>{index+1} · {allNodes.find(node=>node.id===id)?.title}</button></li>)}</ol>
          <p aria-live="polite">{retrieval.find(([id])=>id===selected)?.[1]??selectedNode.detail}</p></>}
        </div>
        <div className={"map"+(flow==="rag"?" map-tracing":"")} ref={mapRef}>
          <svg className="wires" aria-hidden="true">{atlasEdges.map(([from, to], index) => <path key={`${from}-${to}`} d={paths[index] || ""} fill="none" stroke={inFlow(from) && inFlow(to) ? "#dfb584" : "#60788f"} strokeOpacity={flow==="rag"&&(from===selected||to===selected)?1:inFlow(from) && inFlow(to) ? .45 : .12} strokeWidth={flow==="rag"&&(from===selected||to===selected)?3:1} />)}</svg>
          <div className="lanes">{atlasRows.map(row => <div className="lane" key={row.number}><div className="lane-label"><span>{row.number}</span>{row.label}</div>{row.nodes.map(node => <button key={node.id} data-node={node.id} type="button" className={`node${inFlow(node.id) ? "" : " dim"}`} aria-pressed={selected === node.id} aria-controls="ai-atlas-detail" onClick={() => setSelected(node.id)}><b>{node.title}</b><small>{node.subtitle}</small></button>)}</div>)}</div>
        </div>
        <div className="trace-detail" id="ai-atlas-detail" aria-live="polite" aria-atomic="true"><strong>{selectedNode.title.toUpperCase()}</strong><p>{selectedNode.detail}</p></div>
        {example && <aside className="atlas-project-example" aria-label="Related project evidence"><p className="eyebrow">RELATED PROJECT EVIDENCE</p><Link href={example.href}>{example.label} <span aria-hidden="true">↗</span></Link><p>{example.scope}</p></aside>}
      </section></details></HeritageRow></div>
      <div className="foot"><span>eAI · Engineering principles</span><Link href="/engineering">Explore the Engineering Studio <span aria-hidden="true">↗</span></Link></div>
      <p className="caption">Illustrative AI system design · No live execution or performance metrics<br />Barcelona, Spain · Casa Batlló and the Sagrada Família reimagined</p>
    </div>
  </section>;
}
