import ProjectMasthead from "@/components/ProjectMasthead";
import ProjectCover from "@/components/engineering/ProjectCover";
import { publicPageMetadata } from "@/lib/public-metadata";
import Walkthroughs from "@/components/engineering/Walkthroughs";
import RecordedReplay from "@/components/engineering/RecordedReplay";
import "./main-showcase.css";
import type { Metadata } from "next";
import Link from "next/link";
import EngineeringStudio from "@/components/engineering/EngineeringStudio";
import "../threshold.css";
import "./studio.css";
import "./cutaway.css";
import "./evidence-pair.css";

export const metadata: Metadata = {...publicPageMetadata('/engineering','Engineering Studio | eAI','Inspect engineering case studies, recorded evidence and public source by Erdal Kilic.'),
  title: "Engineering Studio | eAI",
  description:
    "Explore eAI engineering case studies, inspect the projects and recorded evidence, and try the engineering tools in one place.",
  alternates: { canonical: "https://www.eai.engineering/engineering" },
};
export default function StudioPage() {
  return (
    <main className="threshold studio-page" id="top">
      <a className="atlas-skip-link" href="#case-studies">
        Skip to case studies
      </a>
      <ProjectMasthead />
      <header className="studio-page-header">
        <Link className="atlas-brand" href="/">
          <span>eAI</span>

        </Link>
        <nav aria-label="Site navigation">
          <Link href="/your-space">Saved work</Link>
          <Link href="/study">Learning Studio →</Link>
        </nav>
      </header>
      <ProjectCover plate="studio"><h1 id="studio-title">Engineering you can <em>inspect.</em></h1></ProjectCover>
      <EngineeringStudio />
      <nav className="studio-paths" aria-label="Explore the Studio">
        <Link href="/engineering/practice">Practice a small case →</Link>
        <Link href="/engineering/lab">Investigation Lab →</Link>
        <Link href="/engineering/projects">Project directory →</Link>
        <Link href="/engineering/field-notes">Field notes →</Link>
        <Link href="/engineering/tour">Five-minute project tour →</Link>
        <Link href="/engineering/change-story">Follow a public change →</Link>
      </nav>
      <details className="studio-archive"><summary>Recorded checkout replay and video walkthroughs</summary>
        <RecordedReplay />
        <Walkthroughs />
      </details>
      <footer className="atlas-footer">
        <Link href="/">eAI / Intelligence Engineered</Link>
        <a href="#top">Back to top ↑</a>
        <small>© 2026 eAI · Erdal Kilic</small>
      </footer>
    </main>
  );
}
