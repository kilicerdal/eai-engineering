import LensGlints from "./LensGlints";
import Link from "next/link";
import Image from "next/image";
import {releasePath} from "@/lib/release-intelligence";
import OpticalBench from "./OpticalBench";
import CollectionArt from "../CollectionArt";

export default function ReleaseFeature({cover=false}:{cover?:boolean}){
 if(!cover)return <section className="ri-feature edition-teaser" id="project-work" tabIndex={-1} aria-labelledby="release-heading">
 <Image src="/collection/optics.webp" width={1860} height={846} loading="eager" alt="A copper penny suspended between precision lenses" unoptimized/>
 <LensGlints/>
 <div className="rebate-question">
  <p className="edition-label">01　/　Flagship project</p>
  <h2 id="release-heading"><Link href={releasePath}>Release Intelligence</Link></h2>
  <p>A 10% rebate on $1.05 comes to <strong>10.5¢</strong>. The rule says to round up. The code pays <strong>10¢</strong>.</p>
  <div className="release-call">
   <details name="verdict">
    <summary>Ship it</summary>
    <p>The customer would lose a penny. Both tests missed the half-cent boundary. A check for 11¢ catches the error.</p>
   </details>
   <details name="verdict">
    <summary>Hold for review</summary>
    <p>At 10.5¢ the rule requires 11¢. The repair returns 11¢ and clears all 500 mismatches across 10,001 synthetic prices.</p>
   </details>
  </div>
  <Link href={releasePath+"#decision"}>Take the release challenge →</Link>
 </div>
 <CollectionArt src="/collection/optics.webp" title="Under the Lens" caption="A penny between the lenses of an imaginary instrument. The independent check brings a rounding error into focus."/>
 <nav className="sweep" aria-label="Synthetic rebate results">
  <span>Recorded study · <br/>Synthetic rebates</span>
  {[["10,001","Prices tested","penny"],["500","Before repair","cases"],["0","After repair","policy"]].map(([value,label,id])=>
   <Link key={id} href={releasePath+"#"+id}><strong>{value}</strong>{label} ↗</Link>)}
 </nav>
 <OpticalBench/>
 </section>
 return <>
 <section className="ri-feature edition-cover" aria-labelledby="release-heading">
 <div><h1 className="edition-label" id="release-heading">01　/　Release Intelligence</h1>
 <p>Two tests <br/>passed.<em>Would you ship?</em></p>
 <p>A Java change passed both tests. An independent check found <strong>500 prices</strong> where a customer would lose a penny.</p>
 <div><a href="#decision">Take the release challenge →</a><a href="#evidence">View evidence ↘</a></div></div>
 <figure><Image src="/collection/balance.webp" width={950} height={733} unoptimized loading="eager" fetchPriority="high" alt="A green check mark and a copper penny on opposing pans of a brass scale."/>
 <div className="engraved-rule" aria-hidden="true" />
 <CollectionArt src="/collection/balance.webp" title="The Weight of Evidence" caption="A passing test and the cost of a rounding error, held in balance."/></figure>
 </section>
 <div className="edition-stats"><p className="edition-label">Flagship project<br/>Synthetic rebate study</p>
 {[["10,001","Prices tested","penny"],["500","Mismatches found","cases"],["0","After repair","policy"]].map(([value,label,id])=><a href={"#"+id} key={id}><strong>{value}</strong>{label}</a>)}</div>
 </>
}
