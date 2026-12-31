import SiteCompanion from "@/components/SiteCompanion";
import Image from "next/image";
import Link from "next/link";
import { showcaseProjects } from "@/lib/main-showcase";
import { projectEdition } from "@/lib/project-editions";
import { releaseProject } from "@/lib/release-intelligence";

const projects = [releaseProject, ...showcaseProjects];

// The conclusion applies only to the cited record or authored example.
const conclusions = {
  "release-intelligence": ["A passing suite missed the rebate error.", "10,001-price sweep", "evidence", "The sweep covers synthetic prices for one rule."],
  playwright: ["The faulty retry created a second order.", "J-REPLAY · Step 04", "evidence", "The injected defect stopped the run before later database checks."],
  healthcare: ["Redelivery preserved one claim.", "Three delivery stages", "evidence", "Moto simulated the queue. The case covers storage only."],
  settlement: ["All 240 trades matched their agreed terms.", "V4.1 scorecard", "evidence", "A seeded day on local SQLite cannot establish production capacity."],
  "agent-reliability": ["Sharing evidence weakened citation support.", "11 of 12 → 10 of 12", "evidence-handoff", "Both policies saw the same 12 synthetic incidents."],
  "quality-lab": ["The proposed test accepted 101. The limit was 100.", "Boundary example", "failure", "This authored exercise provides no measured model pass rate."],
  "ai-lab": ["An explanation still needs a source.", "Investigation workspace", "lab-workspace", "This workspace offers guided practice without a model benchmark."],
} as const;

export default function NextProject({ current }: { current: (typeof projects)[number]["id"] }) {
  const [finding, evidence, anchor, limit] = conclusions[current];
  const next = projects[(projects.findIndex(project => project.id === current) + 1) % projects.length];
  const image = next.id === "release-intelligence" ? "/collection/balance.webp"
    : next.id === "ai-lab" ? "/images/engineering/studio-evidence-trails-v1.webp"
    : next.id === "quality-lab" ? "/images/engineering/studio-computational-landscape-v1.webp"
    : `/collection/${next.id}.webp`;

  return (
    <footer className="project-end">
    <dl className="project-finding">
      <div><dt>Finding</dt><dd>{finding}</dd></div>
      <div><dt>Evidence</dt><dd><a href={"#"+anchor}>{evidence} ↑</a></dd></div>
      <div><dt>Limitation</dt><dd>{limit}</dd></div>
    </dl>
    <Link className="project-turn" href={next.href} prefetch={false}>
      <Image src={image} width={480} height={240} alt="" sizes="(max-width: 700px) 25vw, 18vw" />
      <span>
        <small>Next project　/　{projectEdition(next.id).slice(0, 2)}</small>
        {next.title}&nbsp;→
      </span>
    </Link>
    <nav aria-label="Continue exploring">
      <Link href="/engineering/projects">All projects</Link>
      <Link href="/engineering/tour">Project tour</Link>
      <a href={current === "release-intelligence" ? "#ri-top" : ["playwright","healthcare","settlement"].includes(current) ? "#story-top" : "#top"}>Back to top ↑</a>
    </nav>
    <SiteCompanion project />
    </footer>
  );
}
