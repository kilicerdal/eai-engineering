import Link from "next/link";
import { showcaseProjects } from "@/lib/main-showcase";
import recorded from "../../../public/evidence/order-once.json";
import claim from "../../../public/evidence/claim-redelivery.json";
import settlement from "../../../public/evidence/showcase-v30.json";

// Render the provenance here so the full manifests stay out of the client bundle.
const evidence = {
  playwright: {
    date: recorded.generatedAt,
    commit: recorded.source.commit,
    version: recorded.source.tag,
    environment: "PostgreSQL · disposable local schemas · authored scenario",
    href: "/evidence/order-once.json",
    source: recorded.source.repository,
  },
  healthcare: {
    date: claim.capturedAt,
    commit: claim.source.commit,
    version: "Pinned capture",
    environment: "PostgreSQL · Moto S3/SQS simulation · synthetic claim",
    href: "/evidence/claim-redelivery.json",
    source: claim.source.repository,
  },
  settlement: {
    date: settlement.manifest.generated_at,
    commit: settlement.manifest.source.commit,
    version: settlement.version,
    environment: settlement.manifest.scope,
    href: "/evidence/showcase-v30.json",
    source: "https://github.com/kilicerdal/settlementlab",
  },
};

export default function Walkthroughs() {
  return (
    <section className="main-section" aria-labelledby="walkthrough-title">
      <div className="main-wrap">
        <p className="atlas-eyebrow">WATCH / INSPECT / REPRODUCE</p>
        <h2 id="walkthrough-title">A closer look at the work.</h2>
        <p>Open a walkthrough when you want the longer story. Videos load only when opened and played; recordings do not execute services here.</p>
        <div className="main-directory">
          {showcaseProjects.map(project => {
            if (!("video" in project)) return null;
            const record = evidence[project.id];
            return (
              <article key={project.id}>
                <h3>{project.title}</h3>
                <details>
                  <summary>Watch the repository walkthrough</summary>
                  <video controls preload="none" playsInline aria-label={`${project.title} repository walkthrough`} src={project.video}/>
                  <p>{project.videoNote}</p>
                  <a href={project.video} target="_blank" rel="noreferrer">Open recording separately ↗</a>
                </details>
                <details>
                  <summary>Inspect evidence provenance</summary>
                  <dl>
                    <dt>Evidence version</dt><dd>{record.version}</dd>
                    <dt>Capture date</dt><dd>{record.date}</dd>
                    <dt>Environment</dt><dd>{record.environment}</dd>
                    <dt>Source commit</dt><dd><code>{record.commit}</code></dd>
                  </dl>
                  <p>Historical local evidence, not a live status check. The recording above and the captured evidence can represent different revisions.</p>
                  <div className="main-link-row">
                    <a href={record.href} download>Evidence JSON ↓</a>
                    <a href={`${record.source}/tree/${record.commit}`} target="_blank" rel="noreferrer">Pinned source ↗</a>
                    <Link href={project.href}>Reports &amp; reproduction →</Link>
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
