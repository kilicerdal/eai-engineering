import ProjectMasthead from "@/components/ProjectMasthead";
import { engineeringArt } from "@/lib/engineering-art";
import { publicPageMetadata } from "@/lib/public-metadata";
import Image from "next/image";
import Link from "next/link";
import ArtworkViewer from "@/components/ArtworkViewer";
import { artworks } from "@/lib/artworks";
import "./gallery.css";

export const metadata = publicPageMetadata(
  "/artworks",
  "Behind the artwork | eAI",
  "Explore the engineering studies and heritage illustrations behind eAI, then follow each project to its evidence.",
);

const studies = {
  balance: {
    title: "The Weight of Evidence",
    alt: "A green check and a copper penny on opposite pans of a brass scale.",
    caption: "Two tests passed. The missing penny only came to light when the reviewer checked a price exactly halfway between two cents.",
    label: "Release Intelligence", path: "/release-intelligence", target: "#penny", action: "Try the rounding test",
  },
  ...engineeringArt,
};

const scaleStudy = {
  id: "balance", width: 950, height: 733, title: studies.balance.title,
  caption: studies.balance.alt, inspiration: studies.balance.label, transformation: studies.balance.caption,
};

export default function ArtworksPage() {
  return (
    <main className="refinement-page study-gallery" id="gallery-top">
      <ProjectMasthead />
      <Link href="/">← eAI home</Link>
      <header className="gallery-opening">
        <div>
          <small>ART, IMAGINATION &amp; ENGINEERING</small>
          <h1>A mark can become a world.</h1>
          <p>A copper penny tips a brass scale. A pencil line becomes a dome. These AI-generated illustrations introduce the questions behind the work. Each project holds its own evidence.</p>
          <nav aria-label="Artwork collections">
            <a href="#engineering">Engineering studies · {Object.keys(studies).length} ↓</a>
            <a href="#heritage">Heritage studies · {artworks.length} ↓</a>
          </nav>
        </div>
        <div>
          <ArtworkViewer id="balance" study={scaleStudy} preview={
            <>
              <Image src="/collection/balance.webp" alt="" width={950} height={733} unoptimized loading="eager" />
              <span>Inspect the complete artwork <span aria-hidden="true">⛶</span></span>
            </>
          } />
        </div>
      </header>
      <h2 id="engineering">Engineering studies</h2>
      <div className="artwork-gallery">
        {Object.entries(studies).map(([key, art]) => {
          const [width, height] = key === "balance" ? [950, 733] : [1774, 887];
          const route = "/engineering" + art.path;
          return (
            <article key={key} id={"study-" + key}>
              <Image src={`/collection/${key}.webp`} alt={art.alt} width={width} height={height} unoptimized />
              <div>
                <h3>{art.title}</h3>
                <p>{art.caption}</p>
                <nav aria-label={art.title}>
                  <ArtworkViewer id={key} study={{id:key, width, height, title:art.title, caption:art.alt, inspiration:art.label, transformation:art.caption}} />
                  <Link href={route}>{art.label} →</Link>
                  <Link href={route + art.target}>{art.action} →</Link>
                </nav>
              </div>
            </article>
          );
        })}
      </div>
      <h2 id="heritage">Heritage studies</h2>
      <a href="#gallery-top">Back to collections ↑</a>
      <div className="artwork-gallery">
        {artworks.map(a => (
          <article key={a.id}>
            <Image src={`/images/heritage/${a.id}.webp`} alt={a.caption} width={a.width} height={a.height} sizes="(max-width: 760px) 100vw, 45vw" loading="lazy" />
            <div><h3>{a.title}</h3><p>{a.transformation}</p><ArtworkViewer id={a.id}/></div>
          </article>
        ))}
      </div>
      <a href="#gallery-top">Back to collections ↑</a>
    </main>
  );
}
