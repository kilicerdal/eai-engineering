import RetryArc, {ReplayProvider} from "@/components/engineering/RetryArc";
import SiteCompanion from "@/components/SiteCompanion";
import ReleaseFeature from "@/components/engineering/ReleaseFeature";
import QuietChapter from "@/components/QuietChapter";
import BrassCasting from "@/components/BrassCasting";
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


import InstrumentIcon from "@/components/InstrumentIcon";
import FoundryLight from "@/components/FoundryLight";
import ContactDesk from "@/components/ContactDesk";
import "./contact-desk.css";


import "./threshold.css";
import "./heritage-backgrounds.css";
import "./homepage-clarity.css";
import "./signature-package.css";
import "./foundry.css";

function RoomIcon({ d }: { d: string }) {
 return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"><path d={d}/></svg>;
}

export default function Home() {
 return <main className="threshold edition" id="top">
  <a href="#hero-title" className="atlas-skip-link">Skip to main content</a>
  <HomeHeader/>
  <section className="atlas-hero" aria-labelledby="hero-title">
   <div className="foundry-stage">
    <Image src="/collection/foundry.webp" alt="Sculpted bronze eAI letters on a sunlit workbench" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 148vw, 100vw" className="atlas-landscape" />
    <FoundryLight/>
   </div>
   <div className="atlas-hero-shade" aria-hidden="true"/><div className="engraved-rule" aria-hidden="true"/>
   <div className="atlas-hero-copy">
    <p className="foundry-kicker">Quality engineering &amp; AI reliability</p>
    <h1 id="hero-title" tabIndex={-1}>Would you <br/><em>ship it?</em></h1>
    <p className="home-purpose">Two tests passed. <strong>500 of 10,001</strong> simulated rebates were a cent short.</p>
    <div className="atlas-actions home-primary-actions">
     <Link className="atlas-button primary" href="/engineering/release-intelligence">Explore Release Intelligence <LinkProgress label="Release Intelligence"/><span aria-hidden="true">→</span></Link>
     <Link href="/engineering/projects">All projects ↗<LinkProgress label="projects"/></Link>
    </div><ShortCaseResume/>
   </div>
   <Link href="#project-work" className="edition-scroll" aria-label="Inside the case · Release Intelligence"><svg width="20" height="26" viewBox="0 0 20 26" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M10 1v23m-8-8 8 8 8-8"/></svg>Inside the case</Link>
   <CollectionArt title="The Foundry" src="/collection/foundry.webp" caption="Light across brushed bronze reveals the tool marks on three letters. An imagined precision workshop for eAI."/>
  </section>
  <ReleaseFeature/>
  <FlagshipProjects />
  <ReplayProvider><HeritageRow id="checkout-replay" overlay={<RetryArc />} scene="measure-of-time" caption="The Measure of Time · Ancient geometry, future precision" imageWidth={1122} imageHeight={1402} reverse><RecordedReplay /></HeritageRow></ReplayProvider>
  <QuietChapter chapter="solve" title="Solve a problem or explore an idea" description="Workspace, models and Investigation Lab">  <HeritageRow id="artwork" scene="ephesus-ai" caption="Ephesus · Ancient knowledge, future possibility"><ProblemEntry /></HeritageRow>
  <HeritageRow id="other-paths" scene="mont-saint-michel-ai" caption="Mont-Saint-Michel · An imagined bridge to future intelligence" reverse><div className="heritage-return">
   <YourNextStep />
   <details className="main-wrap problem-other-starts"><summary>Other ways to explore eAI and dAI</summary><StartHere /></details>
   <p className="heritage-scene-caption">Mont-Saint-Michel · An imagined bridge to future intelligence</p>
  </div></HeritageRow>
  <HeritageRow id="models" scene="taj-mahal-ai" caption="Taj Mahal · Imagination carried into the future"><section className="explore-home-entry" aria-labelledby="explore-entry-title"><div><p className="atlas-eyebrow">eAI EXPLORE</p><h2 id="explore-entry-title">See an idea move.</h2><p>Move a pivot. Make waves. Train a tiny AI. Discover nine interactive experiences in engineering and beyond.</p></div><Link href="/explore">Show me how it works →</Link><p className="heritage-scene-caption">Taj Mahal · Imagination carried into the future</p></section></HeritageRow>
  <HeritageRow id="lab-entrance" scene="acropolis-ai" caption="Acropolis · From first principles to future intelligence" reverse><section className="lab-signature-entry" aria-labelledby="lab-entry-title"><div className="lab-entry-wrap"><div><p className="atlas-eyebrow">THE eAI INVESTIGATION LAB</p><h2 id="lab-entry-title">Something went wrong.<br/>Can you find out why?</h2><p>Step inside an engineering case. Make a prediction, inspect the evidence, and challenge the explanation—with an optional AI companion and a notebook for your discoveries.</p><div className="lab-entry-links"><Link className="atlas-button primary" href="/engineering/lab">Enter the Investigation Lab →</Link><Link href="/engineering/lab?view=project">Ask about a project ↗</Link></div></div><div className="lab-entry-method"><div><span>OBSERVED</span>What do the records establish?</div><div><span>INTERPRETATION</span>What might explain it?</div><div><span>MISSING EVIDENCE</span>What don’t we know yet?</div><div><span>NEXT CHECK</span>How could we test that?</div><p>Three recorded cases · One authored exercise · No services executed</p></div></div><p className="heritage-scene-caption">Acropolis · From first principles to future intelligence</p></section></HeritageRow>
</QuietChapter>
  <nav className="ek-routes" aria-label="Quick starts">
   <Link href="/start/two-minutes"><InstrumentIcon mark="stopwatch"/>Try eAI in two minutes&nbsp;→</Link>
   <Link href="/chat"><InstrumentIcon mark="voice"/>Chat with eAI&nbsp;→</Link>
   <Link href="/explore"><InstrumentIcon mark="prism"/>Interactive models&nbsp;→</Link>
  </nav>

  <section id="learning" className="atlas-dai-invitation" aria-labelledby="dai-invitation-title">
   <div className="atlas-dai-art"><Image src="/collection/stacks.webp" alt="A spiral staircase winds through a library under a glass dome." fill sizes="(max-width: 760px) 150vw, 65vw" /><CollectionArt title="The Stacks" src="/collection/stacks.webp" caption="The curve of the staircase repeats the arc of the open book. Follow it from the desk into the light."/></div>
   <div className="atlas-dai-copy"><p className="atlas-eyebrow">dAI Learning Studio</p><h2 id="dai-invitation-title">Turn curiosity into <em>understanding.</em></h2><p>Trace a discovery, study a painting or bring your own material to an AI tutor.</p><a className="atlas-button primary" href="/study">Explore the Learning Studio <span aria-hidden="true">→</span></a><p className="atlas-dai-note">No account required.</p>
    <nav className="main-learning-links" aria-label="Learning rooms">
     <Link href="/study/tutor">AI Tutor<RoomIcon d="M3 4h18v12H9l-6 5zm5 5h8m-8 3h5"/></Link>
     <Link href="/study/reading">Reading Room<RoomIcon d="M12 6Q8 3 2 4v14q6-1 10 2 4-3 10-2V4q-6-1-10 2v14"/></Link>
     <Link href="/study/art">Art Room<RoomIcon d="M3 4h18v16H3zm0 12 5-5 4 4 3-3 6 6M16 8a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0"/></Link>
     <Link href="/study/curiosity">Curiosity Room<RoomIcon d="M12 2a10 10 0 1 0 .1 0ZM8 16l2-6 6-2-2 6z"/></Link>
     <Link href="/study/nobel">Nobel Stories<RoomIcon d="M7 14 5 22l7-4 7 4-2-8M12 2a7 7 0 1 0 .01 0M12 5a4 4 0 1 0 .01 0"/></Link>
     <Link href="/study/materials">Your materials<RoomIcon d="M2 5h7l2 3h11v12H2zm0 6h20"/></Link>
     <Link href="/study/certifications">Certification Studio<RoomIcon d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8"/></Link>
     <Link href="/study#learning-rooms">Browse all learning rooms<RoomIcon d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 3.5h7m-3.5-3.5v7"/></Link>
    </nav>
    <details className="main-discovery"><summary>Why sketching can help you remember</summary><p className="atlas-eyebrow">ONE SMALL DISCOVERY</p><h3>A sketch can be a memory tool.</h3><p>Experiments have found a memory advantage for drawing studied items compared with writing them. Artistic skill is not the goal: representing the idea is.</p><p>Try sketching one idea from your reading, then see what you remember tomorrow.</p><p><a href="https://pubmed.ncbi.nlm.nih.gov/29873039/" target="_blank" rel="noreferrer">Source: Psychonomic Bulletin &amp; Review · 2018 ↗</a></p><Link href="/study/curiosity?fact=drawing-memory">Explore this discovery →</Link></details></div>
  </section>
  <QuietChapter chapter="ideas" title="The ideas and artwork behind eAI" description="Field notes, principles and AI Systems Atlas">  <HeritageRow id="notes" scene="baalbek-suspended" caption="Baalbek · From stone columns to suspended structures"><FieldNotes /></HeritageRow>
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
  <div className="heritage-row heritage-row--reverse" id="atelier">
    <figure className="heritage-row-picture">
     <Image src="/collection/desk.webp" alt="A brass lamp illuminates a drafting table overlooking the city at dusk." fill sizes="(max-width: 760px) 152vw, 78vw" />
     <CollectionArt title="After Hours" src="/collection/desk.webp" caption="The city recedes into dusk. A pool of lamplight brings the drawing on the desk into focus."/>
    </figure>
    <div className="heritage-row-content"><ContactDesk /></div>
  </div>
  <footer className="atlas-footer">
   <BrassCasting/>
   <HomeJumpNav/>
   <nav className="footer-destinations" aria-label="Footer navigation"><span>Resources</span><a href="https://github.com/kilicerdal">GitHub ↗</a><Link href="/study">Learning Studio ↗</Link><Link href="/artworks">Artworks</Link><Link href="/study/privacy">Learning privacy</Link><Link href="/privacy">Website privacy</Link></nav>
   <SiteCompanion embedded/>
   <small>© 2026 eAI · Erdal Kilic <Link href="#top">Back to top ↑</Link></small></footer>
 </main>;
}
