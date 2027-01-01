import Image from "next/image";
import Link from "next/link";
import { engineeringArt, type EngineeringPlate } from "@/lib/engineering-art";
import { projectEdition } from "@/lib/project-editions";

// Each drawing echoes the operation examined in the case.
const marks: Record<EngineeringPlate, string> = {
  studio: "M2 23h52M6 23a22 22 0 0 1 44 0M17 23a11 22 0 0 1 22 0M28 1v22",
  playwright: "M2 8h46l-6-5m6 5-6 5M54 19H8l6-5m-6 5 6 5",
  healthcare: "M1 14h14l5-10 7 20 6-16 4 6h18",
  settlement: "M28 2v23M20 25h16M9 5h38M10 5l-7 13q7 6 14 0ZM46 5l-7 13q7 6 14 0Z",
  "agent-reliability": "M2 14Q28-9 54 14 28 37 2 14ZM21 14a7 7 0 1 0 14 0 7 7 0 1 0-14 0M28 1v26",
};

export default function ProjectCover({ plate, children }: {
  plate: EngineeringPlate;
  children: React.ReactNode;
}) {
  const studio = plate === "studio";
  const art = studio ? {
    ...engineeringArt.studio,
    title: "Inside the workshop",
    alt: "Cutaway of a workshop with a testing press, a drafting table and optical instruments.",
    caption: "Testing, investigation and verification share a roof. The team moves from the press to the plans, then to the lenses that bring the smallest defects into view.",
  } : engineeringArt[plate];
  const image = studio
    ? { src: "/atelier/cutaway.webp", width: 1800, height: 600 }
    : { src: `/collection/${plate}.webp`, width: 1774, height: 887 };
  return (
    <div className="project-cover" data-plate={plate}>
      <Image {...image} alt={art.alt} unoptimized loading="eager" fetchPriority="high" />
      <div className="cover-type">
        <small>
          <svg width="56" height="28" viewBox="0 0 56 28" aria-hidden="true">
            <path d={marks[plate]} fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          {plate !== "studio" && projectEdition(plate).slice(0, 2) + " / "}{art.label}
        </small>
        {children}
        <a href={art.target}>{art.action} ↓</a>
        {plate === "studio" && <a href="#studio-search">Find a project or tool ↓</a>}
        <Link href={plate === "studio" ? "/engineering/projects" : "/engineering#projects"}>
          {plate === "studio" ? "All projects" : "Engineering Studio"} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="engraved-rule" aria-hidden="true" />
      <div className="edition-art">
        <button popoverTarget="cover-study" aria-label={`View artwork · ${art.title}`}>⛶ <span>{art.title}</span></button>
        <div id="cover-study" popover="auto" aria-label={art.title} role="region">
          <button popoverTarget="cover-study" popoverTargetAction="hide">Close ×</button>
          <Image {...image} alt={art.alt} unoptimized />
          <p><strong>{art.title}</strong> · {art.caption}</p>
        </div>
      </div>
    </div>
  );
}
