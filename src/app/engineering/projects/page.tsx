import ProjectMasthead from "@/components/ProjectMasthead";
import { publicPageMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectDirectory } from "@/components/engineering/MainShowcase";
import "../../threshold.css";
import "../main-showcase.css";
import "../studio.css";
export const metadata: Metadata = {...publicPageMetadata('/engineering/projects','Project Directory | eAI','Compare engineering projects, inspect evidence, and open the public source.'),title:"Project Directory | eAI",description:"Practical engineering, project evidence and decisions from eAI."};
export default function Page(){return <main className="threshold studio-page"><ProjectMasthead />
      <header className="studio-page-header"><Link href="/" className="atlas-brand"><span>eAI</span></Link><nav aria-label="Site navigation"><Link href="/engineering">Engineering Studio</Link><Link href="/engineering/tour">Guided tour</Link><Link href="/study">Learning Studio</Link></nav></header><ProjectDirectory/><footer className="atlas-footer"><Link href="/">Return to eAI</Link><Link href="/engineering/tour">Take the guided tour →</Link><small>© 2026 eAI · Erdal Kilic</small></footer></main>}
