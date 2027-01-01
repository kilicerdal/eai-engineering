import ProjectMasthead from "@/components/ProjectMasthead";
import { engineeringArt } from "@/lib/engineering-art";
import { publicPageMetadata } from "@/lib/public-metadata";
import Image from "next/image";
import Link from "next/link";
import ArtworkViewer from "@/components/ArtworkViewer";
import { artworks } from "@/lib/artworks";
import {PlateDetail, GalleryTransition} from "./PlateDetails";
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
          <h1>A mark can <em>become a world.</em></h1>
          <p>Start with the penny. What could a passing test miss? These AI-generated illustrations take you from a small detail to the question behind a project.</p>
          <nav aria-label="Artwork collections">
            <a href="#engineering">Engineering studies <span>{Object.keys(studies).length} ↓</span></a>
            <a href="#heritage">Heritage studies <span>{artworks.length} ↓</span></a>
          </nav>
        </div>
        <div>
          <ArtworkViewer id="balance" study={scaleStudy} preview={
            <>
              <Image src="/collection/balance.webp" alt="" width={950} height={733} unoptimized loading="eager" fetchPriority="high" />
              {/* The amber window maps the visible excerpt back to the balance. */}
              <svg className="gallery-finder" aria-hidden="true" viewBox="0 0 247 190" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M126 9V142M112 147L119 136H133L141 147ZM58 40Q92 29 124 39T192 42M30 117L58 40L93 117ZM162 117L192 42L224 117Z"/>
                <path d="M30 117Q61 139 93 117M162 117Q192 139 224 117M48 103L57 112L73 89"/>
                <circle cx="192" cy="102" r="15"/>
                <path d="M19 157H228" opacity=".5"/>
                <rect x="108" y="57" width="126" height="83" stroke="#ffcb72" fill="#ffcb72" fillOpacity=".16" strokeWidth="5"/>
              </svg>
              <span>Inspect the complete artwork <span aria-hidden="true">⛶</span></span>
            </>
          } />
        </div>
      </header>
      <h2 id="engineering">Engineering studies</h2>
      <div className="artwork-gallery">
        {Object.entries(studies).map(([key, art], index) => {
          const [width, height] = key === "balance" ? [950, 733] : [1774, 887];
          const route = "/engineering" + art.path;
          return (
            <article key={key} id={"study-" + key}>
              <Image src={`/collection/${key}.webp`} alt={art.alt} width={width} height={height} unoptimized />
              <div>
                <header className="gallery-caption">
                  <small aria-hidden="true">{String(index+1).padStart(2,"0")}</small>
                  <h3>{art.title}</h3>
                  <ArtworkViewer id={key} study={{id:key, width, height, title:art.title, caption:art.alt, inspiration:art.label, transformation:art.caption}} />
                </header>
                <p className="gallery-engineering-text"><PlateDetail name={key as keyof typeof studies}/>{art.caption}</p>
                <nav aria-label={art.title}>
                  <Link href={route}>{art.label} →</Link>
                  <Link href={route + art.target}>{art.action} →</Link>
                </nav>
              </div>
            </article>
          );
        })}
      </div>
      <GalleryTransition/>
      <h2 id="heritage">Heritage studies</h2>
      <p>Follow a stone arch, a painted circle or a trail of ink into an imagined space. Each study begins with the detail that inspired it.</p>
      <a href="#gallery-top">Back to collections ↑</a>
      <div className="artwork-gallery">
        {artworks.map((a, index) => (
          <article key={a.id} data-work={a.id} data-vertical={a.height > a.width || undefined}>
            <Image src={`/images/heritage/${a.id}.webp`} alt={a.caption} width={a.width} height={a.height} sizes={index === 0 || index === artworks.length - 1 ? "(max-width: 1610px) 92vw, 1450px" : "(max-width: 760px) 100vw, (max-width: 1610px) 45vw, 700px"} loading="lazy" />
            <div>
              <header className="gallery-caption">
                <small aria-hidden="true">{String(index+1).padStart(2,"0")}</small>
                <h3>{a.title}</h3>
                <ArtworkViewer id={a.id}/>
              </header>
              <p className="gallery-reference"><em>{a.inspiration}</em><span>{a.transformation}</span></p>
            </div>
          </article>
        ))}
      </div>
      <a href="#gallery-top">Back to collections ↑</a>
    </main>
  );
}
