import Image from "next/image";
import Link from "next/link";
import { engineeringArt, type EngineeringPlate } from "@/lib/engineering-art";

export default function ProjectCover({ plate, children }: {
  plate: EngineeringPlate;
  children: React.ReactNode;
}) {
  const art = engineeringArt[plate];
  const src = `/collection/${plate}.webp`;
  return (
    <div className="project-cover" data-plate={plate}>
      <Image src={src} alt={art.alt} width={1774} height={887} unoptimized loading="eager" fetchPriority="high" />
      <div className="cover-type">
        <small>{art.label}</small>
        {children}
        <a href={art.target}>{art.action} ↓</a>
        <Link href={plate === "studio" ? "/engineering/projects" : "/engineering"}>
          {plate === "studio" ? "All projects" : "Engineering Studio"} →
        </Link>
      </div>
      <div className="edition-art">
        <button popoverTarget="cover-study" aria-label={`View artwork · ${art.title}`}>⛶ <span>{art.title}</span></button>
        <div id="cover-study" popover="auto" aria-label={art.title} role="region">
          <button popoverTarget="cover-study" popoverTargetAction="hide">Close ×</button>
          <Image src={src} alt={art.alt} width={1774} height={887} unoptimized />
          <p><strong>{art.title}</strong> · {art.caption}</p>
        </div>
      </div>
    </div>
  );
}
