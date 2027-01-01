import ProjectMasthead from "@/components/ProjectMasthead";
import {publicPageMetadata} from "@/lib/public-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { FieldNotes } from "@/components/engineering/HomeShowcaseSections";
import "../../threshold.css";
import "../main-showcase.css";
import "../studio.css";
import "./journal.css";
export const metadata: Metadata = {...publicPageMetadata('/engineering/field-notes','Engineering Field Notes | eAI','Practical engineering decisions, project evidence and trade-offs.'),title:"Engineering Field Notes | eAI",description:"Practical engineering, project evidence and decisions from eAI."};
export default function Page(){return <main className="threshold field-journal"><ProjectMasthead />
      <header className="studio-page-header"><Link href="/" className="atlas-brand"><span>eAI</span><small>Intelligence Engineered</small></Link><nav aria-label="Site navigation"><Link href="/engineering">Engineering Studio</Link><Link href="/study">Learning Studio</Link></nav></header><FieldNotes full/>
      <section className="main-wrap ri-related journal-postscripts">
        <h2>Release Intelligence&nbsp;· Field notes</h2>
        <div>
          <article>
            <h3>The missing assertion</h3>
            <p>A passing test can still miss a customer promise. In the rebate experiment, a third test printed the wrong amount without failing. One assertion exposed the error.</p>
            <Link href="/engineering/release-intelligence#penny">Inspect the assertion →</Link>
          </article>
          <article>
            <h3>The missed warning</h3>
            <p>When WebKit missed a warning, I held publication. Reproducing a lost edit gave me a fix while leaving the original timeout open to investigation.</p>
            <Link href="/engineering/release-intelligence#review">Follow the release investigation →</Link>
          </article>
        </div>
      </section>
      <footer className="atlas-footer"><Link href="/">Return to eAI</Link><Link href="/engineering/projects">Project directory</Link><small>© 2026 eAI · Erdal Kilic</small></footer></main>}
