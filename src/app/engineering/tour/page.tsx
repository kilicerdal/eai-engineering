import ProjectMasthead from "@/components/ProjectMasthead";
import { publicPageMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { GuidedTour } from "@/components/engineering/MainShowcase";
import "../../threshold.css";
import "../main-showcase.css";
import "../studio.css";
import "./route.css";
export const metadata: Metadata = {...publicPageMetadata('/engineering/tour','Five-minute Project Tour | Erdal Kilic','Start with three engineering projects: checkout retries, claim redelivery and settlement controls. Open each demo, source and evidence directly.'),title:"Five-minute Project Tour | Erdal Kilic",description:"Three SDET portfolio projects in five minutes: checkout retries, claim redelivery and settlement controls, with public evidence and AI assistance explained."};
export default function Page(){return <main className="threshold studio-page"><ProjectMasthead />
      <header className="studio-page-header"><Link href="/" className="atlas-brand"><span>eAI</span></Link><nav aria-label="Site navigation"><Link href="/engineering">Engineering Studio</Link><Link href="/engineering/projects">Projects</Link><Link href="/study">Learning Studio</Link></nav></header><GuidedTour/><footer className="atlas-footer"><Link href="/">Return to eAI</Link><Link href="/engineering/projects">Project directory</Link><small>© 2026 eAI · Erdal Kilic</small></footer></main>}
