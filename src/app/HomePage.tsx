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
import {PriceRule} from "@/components/engineering/ReleaseSession";
import ContactDesk from "@/components/ContactDesk";
import "./contact-desk.css";


import "./threshold.css";
import "./heritage-backgrounds.css";
import "./homepage-clarity.css";
import "./signature-package.css";
import "./foundry.css";

export default function Home() {
 return <main className="threshold edition" id="top">
  <a href="#hero-title" className="atlas-skip-link">Skip to main content</a>
  <HomeHeader/>
  <section className="atlas-hero" aria-labelledby="hero-title">
   <div className="foundry-stage">
    <picture>
     <source media="(min-width: 1600px) and (min-aspect-ratio: 21/10)" srcSet="/atelier/workswide.webp" />
     <Image src="/atelier/foundry.webp" alt="Sculpted bronze eAI letters on a sunlit workbench" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 148vw, 100vw" className="atlas-landscape" />
    </picture>
    <FoundryLight/>
   </div>
   <div className="atlas-hero-shade" aria-hidden="true"/><div className="engraved-rule" aria-hidden="true"/>
   <div className="atlas-hero-copy">
    <p className="foundry-kicker">Quality engineering &amp; AI reliability</p>
    <h1 id="hero-title" tabIndex={-1}>Would you <br/><em><span className="gilding">ship it</span><span className="engraved-question">?<svg aria-hidden="true" focusable="false" viewBox="0 0 49 84">
      <path fill="currentColor" d="M12 57C14 42 34 33 36 16C37 8 35 4 28 4C22 4 17 8 16 13C20 20 14 25 9 22C2 17 12 1 30 1C45 1 49 10 46 21C42 36 19 42 15 57Z"/>
      <circle cx="10" cy="73" r="6" fill="currentColor"/>
     </svg></span></em></h1>
    <p className="home-purpose">Two tests passed. The rebate rule applies to <strong>10,001 prices</strong>.</p>
    <div className="atlas-actions home-primary-actions">
     <Link className="atlas-button primary" href="/engineering/release-intelligence">Explore Release Intelligence <LinkProgress label="Release Intelligence"/><span aria-hidden="true">→</span></Link>
     <Link href="/engineering/projects">All projects →<LinkProgress label="projects"/></Link>
    </div><ShortCaseResume/>
   </div>
   <Link href="#project-work" className="edition-scroll" aria-label="Inside the case · Release Intelligence"><svg width="20" height="26" viewBox="0 0 20 26" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M10 1v23m-8-8 8 8 8-8"/></svg>Inside the case</Link>
   <PriceRule/>
   <CollectionArt title="The Foundry" src="/atelier/foundry.webp" caption="Light across brushed bronze reveals the tool marks on three letters. An imagined precision workshop for eAI."/>
  </section>
  <ReleaseFeature/>
  <FlagshipProjects />
  <ReplayProvider><HeritageRow id="checkout-replay" overlay={<RetryArc />} scene="measure-of-time" caption="The Measure of Time · Ancient geometry, future precision" imageWidth={1122} imageHeight={1402} reverse><RecordedReplay /></HeritageRow></ReplayProvider>
  <QuietChapter chapter="solve" title="Solve a problem or explore an idea" description="Try a model, inspect a failure or work through your own question">  <HeritageRow id="artwork" scene="ephesus-ai" caption="Ephesus · Ancient knowledge, future possibility"><ProblemEntry /></HeritageRow>
  <HeritageRow id="other-paths" scene="mont-saint-michel-ai" caption="Mont-Saint-Michel · An imagined bridge to future intelligence" reverse><div className="heritage-return">
   <YourNextStep />
   <details className="main-wrap problem-other-starts"><summary>Other ways to explore eAI and dAI</summary><StartHere /></details>
   <p className="heritage-scene-caption">Mont-Saint-Michel · An imagined bridge to future intelligence</p>
  </div></HeritageRow>
  <HeritageRow id="models" scene="taj-mahal-ai" caption="Taj Mahal · Imagination carried into the future"><section className="explore-home-entry" aria-labelledby="explore-entry-title"><div><p className="atlas-eyebrow">eAI EXPLORE</p><h2 id="explore-entry-title">See an idea move.</h2><p>Move a pivot. Make waves. Train a tiny AI. Discover nine interactive experiences in engineering and beyond.</p></div><Link href="/explore">Show me how it works →</Link><p className="heritage-scene-caption">Taj Mahal · Imagination carried into the future</p></section></HeritageRow>
  <HeritageRow id="lab-entrance" scene="acropolis-ai" caption="Acropolis · From first principles to future intelligence" reverse><section className="lab-signature-entry" aria-labelledby="lab-entry-title"><div className="lab-entry-wrap"><div><p className="atlas-eyebrow">THE eAI INVESTIGATION LAB</p><h2 id="lab-entry-title">Something went wrong.<br/>Can you find out why?</h2><p>Step inside an engineering case. Make a prediction, inspect the evidence, and challenge the explanation—with an optional AI companion and a notebook for your discoveries.</p><div className="lab-entry-links"><Link className="atlas-button primary" href="/engineering/lab">Enter the Investigation Lab →</Link><Link href="/engineering/lab?view=project">Ask about a project →</Link></div></div><div className="lab-entry-method"><div><span>OBSERVED</span>What do the records establish?</div><div><span>INTERPRETATION</span>What might explain it?</div><div><span>MISSING EVIDENCE</span>What don’t we know yet?</div><div><span>NEXT CHECK</span>How could we test that?</div><p>Three recorded cases · One authored exercise · No services executed</p></div></div><p className="heritage-scene-caption">Acropolis · From first principles to future intelligence</p></section></HeritageRow>
</QuietChapter>
  <nav className="ek-routes" aria-label="Quick starts">
   <Link href="/start/two-minutes"><InstrumentIcon mark="stopwatch"/>Try eAI in two minutes&nbsp;→</Link>
   <Link href="/chat"><InstrumentIcon mark="voice"/>Chat with eAI&nbsp;→</Link>
   <Link href="/explore"><InstrumentIcon mark="prism"/>Interactive models&nbsp;→</Link>
  </nav>

  <section id="learning" className="atlas-dai-invitation" aria-labelledby="dai-invitation-title">
   <div className="atlas-dai-art"><Image src="/collection/stacks.webp" alt="A spiral staircase winds through a library under a glass dome." fill sizes="(max-width: 760px) 150vw, 65vw" /><CollectionArt title="The Stacks" src="/collection/stacks.webp" caption="The curve of the staircase repeats the arc of the open book. Follow it from the desk into the light."/></div>
   <div className="atlas-dai-copy"><p className="atlas-eyebrow">dAI Learning Studio</p><h2 id="dai-invitation-title">Turn curiosity into <em>understanding.</em></h2><p>Look for a painter’s first idea, follow an experiment or ask the AI Tutor about a passage you’re reading.</p><a className="atlas-button primary" href="/study">Explore the Learning Studio <span aria-hidden="true">→</span></a><p className="atlas-dai-note">No account required.</p>
    <nav className="main-learning-links" aria-label="Learning rooms">
     <Link href="/study/tutor">AI Tutor<InstrumentIcon mark="voice"/></Link>
     <Link href="/study/reading">Reading Room<InstrumentIcon mark="book"/></Link>
     <Link href="/study/art">Art Room<InstrumentIcon mark="gallery"/></Link>
     <Link href="/study/curiosity">Curiosity Room<InstrumentIcon mark="compass"/></Link>
     <Link href="/study/nobel">Nobel Stories<InstrumentIcon mark="medal"/></Link>
     <Link href="/study/materials">Your materials<InstrumentIcon mark="folio"/></Link>
     <Link href="/study/certifications">Certification Studio<InstrumentIcon mark="study"/></Link>
     <Link href="/study#learning-rooms">Browse all learning rooms<InstrumentIcon mark="prism"/></Link>
    </nav>
    <details className="main-discovery"><summary>Why sketching can help you remember</summary><p className="atlas-eyebrow">ONE SMALL DISCOVERY</p><h3>A sketch can be a memory tool.</h3><p>Experiments have found a memory advantage for drawing studied items compared with writing them. Artistic skill is not the goal: representing the idea is.</p><p>Try sketching one idea from your reading, then see what you remember tomorrow.</p><p><a href="https://pubmed.ncbi.nlm.nih.gov/29873039/" target="_blank" rel="noreferrer">Source: Psychonomic Bulletin &amp; Review · 2018 ↗</a></p><Link href="/study/curiosity?fact=drawing-memory">Explore this discovery →</Link></details></div>
  </section>
  <QuietChapter chapter="ideas" title="The ideas and artwork behind eAI" description="Read the field notes and explore the AI Systems Atlas">  <HeritageRow id="notes" scene="baalbek-suspended" caption="Baalbek · From stone columns to suspended structures"><FieldNotes /></HeritageRow>
  <AIPhilosophy>
    <p>In <Link href="/engineering/release-intelligence">Release Intelligence</Link>, a rounding change passed both examples. Follow the synthetic rebate through three checks.</p>
    <ol className="proof-path">
      <li><Link href="/engineering/release-intelligence#penny">01　Try the $1.05 purchase in the simulator →</Link></li>
      <li><Link href="/engineering/release-intelligence#sweep">02　See how the tests missed 500 prices →</Link></li>
      <li><Link href="/engineering/release-intelligence#evidence">03　Verify the recorded repair →</Link></li>
    </ol>
    <nav className="proof-sources" aria-label="Project resources">
      <Link href="/engineering/projects">Explore the projects →</Link>
      <a href="https://github.com/kilicerdal/release-intelligence">Source on GitHub ↗</a>
    </nav>
  </AIPhilosophy>
</QuietChapter>
  <div className="heritage-row heritage-row--reverse" id="atelier">
    <figure className="heritage-row-picture">
     <Image src="/atelier/nightdesk.webp" alt="A brass lamp illuminates a drawing and a bronze eAI model against the evening skyline." fill sizes="(max-width: 760px) 152vw, 78vw" />
     <svg className="window-study" aria-hidden="true" viewBox="0 0 650 650" preserveAspectRatio="xMidYMid slice"
       stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round">
       {/* Study on the blank left edge of the optical drawing. */}
       <g transform="matrix(.85 0 -.27 .7 220 419)">
         <path d="M1 85V37a30 30 0 0 1 60 0v48zM5 85V37a26 26 0 0 1 52 0v48M5 37h52M6 52h50M5 68h52M31 11v74M18 15v70M44 15v70"/>
         <path d="M9 24h44M9 37l22-26 22 26M-5 85h73M-4 37h72M31 1v92M-5 89h69" strokeWidth=".55"/>
         <path d="M-5 8h74M-6 80V7m73 75V5M1 91h60" strokeDasharray="5 3" strokeWidth=".6"/>
         <path d="M-8 10l4-4M65 10l4-4M0 93l4-4m55 4 4-4"/>
       </g>
     </svg>
     <span aria-hidden="true" className="after-hours-light"/>
     <span className="makers-mark" aria-hidden="true">eAI</span>
     <CollectionArt title="After Hours" src="/atelier/nightdesk.webp" caption="A small bronze model of the foundry letters stands on the drafting table at dusk."/>
    </figure>
    <div className="heritage-row-content"><ContactDesk /></div>
  </div>
  <footer className="atlas-footer">
   <BrassCasting/>
   <HomeJumpNav/>
   <nav className="footer-destinations" aria-label="Footer navigation"><span>Resources</span><a href="https://github.com/kilicerdal">GitHub ↗</a><Link href="/study">Learning Studio →</Link><Link href="/artworks">Artworks</Link><Link href="/study/privacy">Learning privacy</Link><Link href="/privacy">Website privacy</Link></nav>
   <SiteCompanion embedded/>
   <small>© 2026 eAI · Erdal Kilic <Link href="#top">Back to top ↑</Link></small></footer>
 </main>;
}
