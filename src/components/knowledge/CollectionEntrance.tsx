import Link from 'next/link';
import {stories,references,type Collection,type Story} from '@/lib/knowledge/stories';
import {readingMinutes,storyHref,storyReferences} from '@/lib/knowledge/story-utils';
import NobelPlate from './NobelPlate';
import NobelCollectionTools from './NobelCollectionTools';
import {KnowledgeCollectionResume} from './NobelReadingTools';

// Small high-contrast silhouettes echo each investigation's larger plate.
const objects: Record<string,string> = {
  antikythera: "M14 2h4l1 4 3 1 4-2 2 3-2 4 1 2 4 1v4l-4 1-1 2 2 4-3 2-4-2-2 1-1 4h-4l-1-4-2-1-4 2-3-3 2-4-1-2-4-1v-4l4-1 1-2-2-4 3-3 4 2 2-1ZM16 9a7 7 0 1 0 .01 0M16 13a3 3 0 1 0 .01 0",
  penicillin: "M2 13a14 9 0 1 0 28 0a14 9 0 1 0-28 0M4 13a12 7 0 1 0 24 0a12 7 0 1 0-24 0M2 18q14 12 28 0v3q-14 13-28 0ZM12 9a4 3 0 1 0 .01 0M21 13a2 2 0 1 0 .01 0M19 9a1 1 0 1 0 .01 0",
  light: "M14 1h3v8h-3zM3 6l2-2 6 6-2 2ZM29 6l-2-2-6 6 2 2ZM3 16c9 3 17-3 26 0v4c-9-3-17 3-26 0ZM3 23c9 3 17-3 26 0v4c-9-3-17 3-26 0ZM14 13a2 2 0 1 0 .01 0",
  'plate-tectonics': "M1 10l13-5-4 9 5 1-4 8-10 3ZM31 7l-13 5 4 1-5 11 14-4ZM17 2l-3 10 5 2-7 16 3-14-4-2Z",
  'cosmic-background': "M4 9l20 14A14 14 0 0 1 4 9ZM7 9l11-2-5 6 2 1 5-6 2 10 2 1-3-15-16 3ZM20 3a2 2 0 1 0 .01 0M12 23l-3 7h14l-5-6Z",
};

export default function CollectionEntrance({collection}:{collection:Collection}){
  const discovery=collection==='discoveries';
  const selected=stories.filter(s=>s.collection===collection);
  const featured=selected.find(s=>s.slug===(discovery?'antikythera-mechanism':'2017-gravitational-waves')) || selected[0];
  const card=(s:Story,i:number)=><article className="knowledge-story-card" key={s.slug}>
    <Link className="kn-card-visual" aria-label={s.name} href={storyHref(s)}><NobelPlate story={s} compact/></Link>
    <div className="knowledge-card-copy"><p className="kn-kicker">{String(i+1).padStart(2,'0')} / {s.topic}</p>
      <h3><Link href={storyHref(s)}>{s.name} <span aria-hidden="true">→</span></Link></h3>
      <p className="story-subtitle">{s.title}</p><p>{s.dek}</p><div className="kn-card-question"><span>QUESTION TO CARRY</span><p>{s.question}</p></div><div className="kn-card-meta"><span>{s.period}</span><span>About {readingMinutes(s)} min</span></div>
      <Link className="kn-text-link" href={storyHref(s)+'#visual-journey'}>Explore the diagram →</Link>
    </div>
  </article>;
  return <>
    <header className="knowledge-entrance"><div className="kn-entrance-heading">
      <p className="kn-kicker">{discovery?'THE CURIOSITY ROOM / GREAT DISCOVERIES':'NOBEL STORIES / 1911 – 2024'}</p>
      <h1>{discovery?<>How a clue<br/>becomes <em>evidence.</em></>:<>The work<br/><em>behind the prize.</em></>}</h1>
      <p className="kn-dek">{discovery
        ? 'Look inside a bronze fragment or trace the stripes on the ocean floor. Change the diagram in each story to see how a discovery took shape.'
        : 'From Marie Curie’s laboratory to the pages of Toni Morrison, explore the people, instruments and ideas behind these awards.'}</p>
      <a className="kn-primary" href="#opening-stories">Explore the stories <span aria-hidden="true">↓</span></a>
      <p className="kn-small">{selected.length} {discovery?'investigations across science and history':'illustrated histories across five Nobel categories and Economic Sciences'}</p>
    </div>
    <Link className="knowledge-entrance-art" href={storyHref(featured)}>
      {discovery && <NobelPlate story={featured} compact/>}
      <div>
        <span>{discovery?'Interactive diagram':'Featured award'} · {readingMinutes(featured)} min</span>
        <strong>{featured.name} →</strong>
        <p>{featured.question}</p>
      </div>
    </Link>
    </header>
    <section className="kn-opening" id="opening-stories" aria-labelledby={discovery?"opening-title":"nobel-tools-title"}>
      {discovery && <nav className="discovery-index" aria-labelledby="opening-title">
        <h2 id="opening-title">Choose an investigation</h2>
        {selected.map((story,i) => (
          <Link href={storyHref(story)} key={story.slug}>
            <span>{String(i+1).padStart(2,'0')}</span>
            <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="currentColor" fillRule="evenodd"><path d={objects[story.visual]}/></svg>
            {story.name}
            <small>{readingMinutes(story)} min →</small>
          </Link>
        ))}
      </nav>}
      {discovery?<><KnowledgeCollectionResume collection="discoveries"/><div className="kn-story-grid">{selected.map(card)}</div></>:<NobelCollectionTools stories={selected.map(story=>({...story,plate:<NobelPlate story={story} compact/>,sourceTitles:storyReferences(story).map(id=>references[id]?.title||'')}))} processLinks={{selection:references['nobel-selection-process'].url,statutes:references['nobel-foundation-statutes'].url}}/>}
    </section>
    {discovery?<section className="kn-approach"><p className="kn-kicker">A WAY OF READING</p><h2>Begin with wonder. Stay for the explanation.</h2>
      <div className="kn-approach-grid"><article><span>01</span><h3>{discovery?'The question':'The official record'}</h3><p>{discovery?'What seemed surprising, and which earlier assumptions made it difficult to explain?':'Identify the recipients, award year and motivation before interpreting their significance.'}</p></article><article><span>02</span><h3>{discovery?'The investigation':'The wider achievement'}</h3><p>{discovery?'Follow the people, methods, measurements and practical obstacles that shaped the answer.':'Trace the work across collaborators, institutions and the ideas that made the recognized advance possible.'}</p></article><article><span>03</span><h3>The evidence and its limits</h3><p>Which observations support the explanation, and which parts of it remain open to debate?</p></article></div>
    </section>:<details className="nobel-extra kn-approach-disclosure"><summary>How to read these studies</summary><section className="kn-approach"><h2>Recognition is an entrance into the work.</h2><div className="kn-approach-grid"><article><span>01</span><h3>The official record</h3><p>Identify the recipients, award year and motivation before interpreting their significance.</p></article><article><span>02</span><h3>The wider achievement</h3><p>Trace the work across collaborators, institutions and the ideas that made the recognized advance possible.</p></article><article><span>03</span><h3>The evidence and its limits</h3><p>Which observations support the explanation, and which parts of it remain open to debate?</p></article></div><p className="kn-scope">The Economic Sciences award is formally the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel. It was established in 1968 by Sveriges Riksbank and is administered alongside the Nobel Prizes. <a href={references['nobel-facts'].url} target="_blank" rel="noreferrer">Official prize context ↗</a></p><aside className="kn-selection-note"><p className="kn-kicker">WHY THESE STORIES</p><h3>A collection to explore, not a ranking of importance.</h3><p>These eighteen studies were selected to show different kinds of recognized work and to make the gap between an official citation and a fuller history visible. They are an opening selection, not a representative survey of every era, region, discipline or contributor; that scope should be widened carefully as the collection grows.</p></aside></section></details>}
    <aside className="kn-bridge"><div><p className="kn-kicker">{discovery?'FOLLOW THE RECOGNITION':'UNDERSTAND THE DISCOVERY'}</p><h2>{discovery?'What happened after the breakthrough?':'What made the achievement possible?'}</h2><p>{discovery?'The Nobel companions examine how these achievements were recognised and why the recipients’ names tell only part of the story.':'The discovery companions explain the experimental puzzle, the scientific reasoning and the evidence in greater depth.'}</p></div><Link className="kn-primary" href={discovery?'/study/nobel':'/study/curiosity/discoveries'}>Explore {discovery?'Nobel Stories':'Great Discoveries'} →</Link></aside>
    <p className="kn-editorial-note">Original dAI editorial accounts with claim-specific references. {discovery?'The existing Curiosity Room remains available for shorter discoveries.':'Independent editorial collection; official award records are linked in each story.'} The diagrams are original explanatory illustrations.</p>
  </>;
}
