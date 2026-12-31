import Image from "next/image";
import Link from "next/link";
import { showcaseProjects } from "@/lib/main-showcase";
import { projectEdition } from "@/lib/project-editions";
import { releaseProject } from "@/lib/release-intelligence";

const projects = [releaseProject, ...showcaseProjects];

export default function NextProject({ current }: { current: (typeof projects)[number]["id"] }) {
  const next = projects[(projects.findIndex(project => project.id === current) + 1) % projects.length];
  const image = next.id === "release-intelligence" ? "/collection/balance.webp"
    : next.id === "ai-lab" ? "/images/engineering/studio-evidence-trails-v1.webp"
    : next.id === "quality-lab" ? "/images/engineering/studio-computational-landscape-v1.webp"
    : `/collection/${next.id}.webp`;

  return (
    <Link className="project-turn" href={next.href} prefetch={false}>
      <Image src={image} width={480} height={240} alt="" sizes="(max-width: 700px) 25vw, 18vw" />
      <span>
        <small>Next project　/　{projectEdition(next.id).slice(0, 2)}</small>
        {next.title}&nbsp;→
      </span>
    </Link>
  );
}
