import Balance from "@/app/engineering/release-intelligence/Balance";
import LensGlints from "./LensGlints";
import Link from "next/link";
import Image from "next/image";
import {releasePath} from "@/lib/release-intelligence";
import OpticalBench from "./OpticalBench";
import CollectionArt from "../CollectionArt";
import {ReleaseSession, RebateStudy, Verdicts} from "./ReleaseSession";
import "./release-study.css";
import "./proof-sheet.css";

export default function ReleaseFeature({cover=false}:{cover?:boolean}){
 if(!cover)return <ReleaseSession><section className="ri-feature edition-teaser" id="project-work" tabIndex={-1} aria-labelledby="release-heading">
 <Image src="/collection/optics.webp" width={1860} height={846} loading="lazy" sizes="100vw" alt="A copper penny suspended between precision lenses"/>
 <LensGlints/>
 <div className="rebate-question">
  <p className="edition-label">01　/　Flagship project</p>
  <h2 id="release-heading"><Link href={releasePath}>Release <em>Intelligence</em></Link></h2>
  <p>A shop promises a 10% rebate and rounds half cents up. What does it owe on <strong>$1.05</strong>?</p>
  <Verdicts/>
  <Link href={releasePath+"#decision"}>Take the release challenge →</Link>
 </div>
 <CollectionArt src="/collection/optics.webp" title="Under the Lens" caption="A penny between the lenses of an imaginary instrument. The independent check brings a rounding error into focus."/>
 <RebateStudy />
 <OpticalBench/>
 <span className="coin-edge" aria-hidden="true"/>
 </section></ReleaseSession>
 return <>
 <section className="ri-feature edition-cover" aria-labelledby="release-heading">
 <div><h1 className="edition-label" id="release-heading"><span aria-hidden="true">01 / </span>Release Intelligence</h1>
 <p>Two tests <br/>passed.<em>Would you ship?</em></p>
 <p>A Java change affects how a 10% rebate rounds.</p>
 <ol className="ri-price-line" aria-label="Original test coverage">
   <li><strong>$1.04</strong>Passed</li>
   <li><strong>$1.05</strong>Untested</li>
   <li><strong>$1.06</strong>Passed</li>
 </ol>
 <div><a href="#decision">Take the challenge ↓</a><a href="#evidence">View evidence ↓</a></div></div>
 <figure><Image unoptimized src="/collection/balance.webp" width={950} height={733} sizes="(max-width:760px) 100vw, 60vw" loading="eager" fetchPriority="high" alt="A green check mark and a copper penny on opposing pans of a brass scale."/>
 <Balance/>
 <div className="engraved-rule" aria-hidden="true" />
 <CollectionArt src="/collection/balance.webp" title="The Weight of Evidence" caption="A passing test and the cost of a rounding error, held in balance."/></figure>
 </section>
 <RebateStudy cover />
 </>
}
