import Link from "next/link";
import Image from "next/image";
import {releasePath} from "@/lib/release-intelligence";
import {LinkProgress} from "../HomeHeader";
import CollectionArt from "../CollectionArt";

export default function ReleaseFeature({cover=false}:{cover?:boolean}){
 if(!cover)return <section className="ri-feature edition-teaser" id="project-work" tabIndex={-1} aria-labelledby="release-heading">
 <Image src="/collection/coin.webp" width="886" height="217" alt="A penny on a brass balance in a vaulted hall" unoptimized/>
 <div><p className="edition-label">Flagship project</p>
 <h2 id="release-heading"><Link href={releasePath}>Release Intelligence <LinkProgress/><span>→</span></Link></h2>
 <Link href={releasePath+"#decision"}>Take the release challenge →</Link></div>
 </section>
 return <>
 <section className="ri-feature edition-cover" aria-labelledby="release-heading">
 <div><h1 className="edition-label" id="release-heading">01　 /　 Release Intelligence</h1>
 <p>Two tests <br/>passed.<em>Would you ship?</em></p>
 <p>A Java change passed both tests. An independent check found 500 prices where a customer would lose a penny.</p>
 <div><a href="#decision">Take the release challenge →</a><a href="#evidence">View evidence ↘</a></div></div>
 <figure><Image src="/collection/balance.webp" width={950} height={733} unoptimized loading="eager" fetchPriority="high" alt="A green check mark and a copper penny on opposing pans of a brass scale."/>
 <CollectionArt src="/collection/balance.webp" title="The Weight of Evidence" caption="A passing test and the cost of a rounding error, held in balance."/></figure>
 </section>
 <div className="edition-stats"><p className="edition-label">Synthetic rebate study</p>
 {[["10,001","Prices tested","penny"],["500","Mismatches found","cases"],["0","After repair","policy"]].map(([value,label,id])=><a href={"#"+id} key={id}><strong>{value}</strong>{label}</a>)}</div>
 </>
}
