import ReleaseFeature from "@/components/engineering/ReleaseFeature";
import QuietChapter from "@/components/QuietChapter";
import BrandWordmark from "@/components/BrandWordmark";
import ShortCaseResume from '@/components/ShortCaseResume';

import HeritageRow from "@/components/HeritageRow";
import ProblemEntry from "@/components/problem/ProblemEntry";
import YourNextStep from "@/components/YourNextStep";
import AIPhilosophy from "@/components/engineering/AIPhilosophy";
import "./engineering/ai-atlas.css";
import {StartHere, FlagshipProjects, FieldNotes} from "@/components/engineering/HomeShowcaseSections";
import RecordedReplay from "@/components/engineering/RecordedReplay";
import "./engineering/main-showcase.css";
import "./engineering/lab/lab.css";
import "./explore/explore.css";
import "./engineering/studio.css";
import Image from "next/image";
import Link from "next/link";
import HomeJumpNav from "@/components/HomeJumpNav";
import HomeHeader, {LinkProgress} from '@/components/HomeHeader';
import "./collection.css";
import CollectionArt from "@/components/CollectionArt";


import ContactDesk from "@/components/ContactDesk";
import "./contact-desk.css";


import "./threshold.css";
import "./heritage-backgrounds.css";
import "./homepage-clarity.css";
import "./signature-package.css";

export default function Home() {
 return <main className="threshold edition" id="top">
  <a href="#hero-title" className="atlas-skip-link">Skip to main content</a>
  <HomeHeader/>
  <section className="atlas-hero" aria-labelledby="hero-title">
   <Image src="/collection/stones.webp" alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="atlas-landscape" />
   <div className="atlas-hero-shade"/>
   <div className="atlas-hero-copy">
    <p className="atlas-eyebrow">eAI　 /　 SOFTWARE ENGINEERING</p>
    <h1 id="hero-title" tabIndex={-1}>Intelligence, engineered. <br/><em>Reliability, demonstrated.</em></h1>
    <p className="home-purpose">Explore software tests, failure investigations and AI decisions.</p>
    <div className="atlas-actions home-primary-actions">
     <Link className="atlas-button primary" href="/engineering">Explore the work <LinkProgress/><span aria-hidden="true">→</span></Link>
     <a href="#about">About eAI ↘</a>
    </div><ShortCaseResume/>
   </div>
   <a href="#project-work" className="edition-scroll" aria-label="Scroll to Release Intelligence">↓</a>
   <CollectionArt title="Göbekli Tepe" src="/collection/stones.webp" caption="Ancient curiosity, future possibility. An imagined view of the stone enclosures in Türkiye beneath a celestial chart."/>
  </section>
  <ReleaseFeature/>
  <FlagshipProjects />
  <HeritageRow scene="measure-of-time" caption="The Measure of Time · Ancient geometry, future precision" imageWidth={1122} imageHeight={1402} reverse><RecordedReplay /></HeritageRow>
  <QuietChapter title="Solve a problem or explore an idea" description="Engineering workspace, interactive experiences and the Investigation Lab">  <HeritageRow id="artwork" scene="ephesus-ai" caption="Ephesus · Ancient knowledge, future possibility"><ProblemEntry /></HeritageRow>
  <HeritageRow scene="mont-saint-michel-ai" caption="Mont-Saint-Michel · An imagined bridge to future intelligence" reverse><div className="heritage-return">
   <YourNextStep />
   <details className="main-wrap problem-other-starts"><summary>Other ways to explore eAI and dAI</summary><StartHere /></details>
   <p className="heritage-scene-caption">Mont-Saint-Michel · An imagined bridge to future intelligence</p>
  </div></HeritageRow>
  <HeritageRow scene="taj-mahal-ai" caption="Taj Mahal · Imagination carried into the future"><section className="explore-home-entry" aria-labelledby="explore-entry-title"><div><p className="atlas-eyebrow">NEW / eAI EXPLORE</p><h2 id="explore-entry-title">See an idea move.</h2><p>Move a pivot. Make waves. Train a tiny AI. Discover nine interactive experiences in engineering and beyond.</p></div><Link href="/explore">Show me how it works →</Link><p className="heritage-scene-caption">Taj Mahal · Imagination carried into the future</p></section></HeritageRow>
  <HeritageRow scene="acropolis-ai" caption="Acropolis · From first principles to future intelligence" reverse><section className="lab-signature-entry" aria-labelledby="lab-entry-title"><div className="lab-entry-wrap"><div><p className="atlas-eyebrow">NEW / THE eAI INVESTIGATION LAB</p><h2 id="lab-entry-title">Something went wrong.<br/>Can you find out why?</h2><p>Step inside an engineering case. Make a prediction, inspect the evidence, and challenge the explanation—with an optional AI companion and a notebook for your discoveries.</p><div className="lab-entry-links"><Link className="atlas-button primary" href="/engineering/lab">Enter the Investigation Lab →</Link><Link href="/engineering/lab?view=project">Ask about a project ↗</Link></div></div><div className="lab-entry-method"><div><span>OBSERVED</span>What do the records establish?</div><div><span>INTERPRETATION</span>What might explain it?</div><div><span>MISSING EVIDENCE</span>What don’t we know yet?</div><div><span>NEXT CHECK</span>How could we test that?</div><p>Three recorded cases · One authored exercise · No services executed</p></div></div><p className="heritage-scene-caption">Acropolis · From first principles to future intelligence</p></section></HeritageRow>
</QuietChapter>
  <nav className="ek-routes" aria-label="Quick starts"><Link href="/start/two-minutes">Try eAI in two minutes →</Link><Link href="/chat">Chat with eAI →</Link><Link href="/explore">Interactive models →</Link></nav>

  <section id="learning" className="atlas-dai-invitation" aria-labelledby="dai-invitation-title">
   <div className="atlas-dai-art"><Image src="/images/study/library-horizon.webp" alt="" fill sizes="(max-width: 760px) 100vw, 44vw" /></div>
   <div className="atlas-dai-copy"><p className="atlas-eyebrow">dAI LEARNING STUDIO · FROM eAI ENGINEERING</p><h2 id="dai-invitation-title">Turn curiosity into understanding.</h2><p>Learn with an AI tutor, work from your materials, and prepare with purpose.</p><ul aria-label="Learning Studio features"><li>Personal learning plans</li><li>AI tutoring</li><li>PSAT &amp; SAT practice</li><li>Reading Room</li></ul><a className="atlas-button primary" href="/study">Explore the Learning Studio <span aria-hidden="true">→</span></a><p className="atlas-dai-note">Start without an account.</p><nav className="main-learning-links" aria-label="Learning rooms"><Link href="/study/tutor">AI Tutor ↗</Link><Link href="/study/reading">Reading Room ↗</Link><Link href="/study/art">Art Room ↗</Link><Link href="/study/curiosity">Curiosity Room ↗</Link><Link href="/study/nobel">Nobel Stories ↗</Link><Link href="/study/materials">Your materials ↗</Link><Link href="/study/certifications">Certification Studio ↗</Link><Link href="/study#learning-rooms">Browse all learning rooms →</Link></nav><aside className="main-discovery"><p className="atlas-eyebrow">ONE SMALL DISCOVERY</p><h3>A sketch can be a memory tool.</h3><p>Experiments have found a memory advantage for drawing studied items compared with writing them. Artistic skill is not the goal: representing the idea is.</p><p><a href="https://pubmed.ncbi.nlm.nih.gov/29873039/" target="_blank" rel="noreferrer">Source: Psychonomic Bulletin &amp; Review · 2018 ↗</a></p><Link href="/study/curiosity?fact=drawing-memory">Explore this discovery →</Link></aside></div>
  </section>
  <QuietChapter title="The ideas and artwork behind eAI" description="Field notes, engineering principles and the AI Systems Atlas">  <HeritageRow scene="baalbek-suspended" caption="Baalbek · From stone columns to suspended structures"><FieldNotes /></HeritageRow>
  <AIPhilosophy>
    <p>In <Link href="/engineering/release-intelligence">Release Intelligence</Link>, a rounding change passed both examples. Follow the synthetic rebate through three checks.</p>
    <ol className="proof-path">
      <li><Link href="/engineering/release-intelligence#penny">01　Try the $1.05 purchase in the simulator →</Link></li>
      <li><Link href="/engineering/release-intelligence#cases">02　See how the tests missed 500 prices →</Link></li>
      <li><Link href="/engineering/release-intelligence#evidence">03　Verify the recorded repair →</Link></li>
    </ol>
    <nav className="proof-sources" aria-label="Project resources">
      <Link href="/engineering/projects">Explore the projects ↗</Link>
      <a href="https://github.com/kilicerdal/release-intelligence">Source on GitHub ↗</a>
    </nav>
  </AIPhilosophy>
</QuietChapter>
  <HeritageRow scene="hegra-knowledge" caption="Hegra · A future of knowledge within the earth" reverse><ContactDesk /></HeritageRow>
  <HomeJumpNav/>
  <footer className="atlas-footer"><a className="atlas-brand" href="#top"><BrandWordmark/></a><nav className="footer-destinations" aria-label="Footer navigation"><a href="https://github.com/kilicerdal">GitHub ↗</a><Link href="/study">Learning Studio ↗</Link><Link href="/artworks">Artworks</Link><Link href="/study/privacy">Learning privacy</Link><Link href="/privacy">Website privacy</Link></nav><small>© 2026 eAI · Erdal Kilic</small></footer>
 </main>;
}
