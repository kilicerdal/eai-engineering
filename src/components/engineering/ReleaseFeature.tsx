import Link from "next/link";
import Image from "next/image";
import { releasePath, version } from "@/lib/release-intelligence";
import "./release-feature.css";

export function ReleaseMark() {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M20 3v31M11 34h18M4 10l32 4M9 11L3 24h12L9 11M31 14l-6 13h12l-6-13M3 24q6 8 12 0M25 27q6 8 12 0" />
      <circle cx="20" cy="12" r="3" fill="#081521" />
    </svg>
  );
}

export default function ReleaseFeature({ cover = false }: { cover?: boolean }) {
  const Title = cover ? "h1" : "h2";
  const base = cover ? "" : releasePath;
  return (
    <section id={cover ? undefined : "project-work"} className="ri-feature" aria-labelledby="release-heading">
      <figure>
        <Image
          src="/images/release-intelligence/weight.webp"
          width={1536}
          height={1024}
          unoptimized
          loading={cover ? "eager" : "lazy"}
          alt="A copper penny outweighs a luminous green check mark in a vaulted hall."
        />
        <figcaption>The Weight of Evidence</figcaption>
      </figure>
      <div className="ri-intro">
        <div className="ri-sign">
          <ReleaseMark />
          Flagship project · {version}
        </div>
        <Title id="release-heading">Release Intelligence</Title>
        <p className="ri-hook">
          Two tests passed.
          <br />
          <em>Would you ship?</em>
        </p>
        <p className="ri-lede">
          {cover
            ? "A retailer promises a 10% rebate and rounds half cents up. You’re reviewing a Java change that alters how the rebate is calculated. What evidence would you ask for?"
            : "A change to a Java rebate calculation passed both tests. An independent check found 500 prices where a customer would lose a penny."}
        </p>
        <div className="ri-actions">
          <Link href={base + "#decision"}>
            Take the release challenge <span aria-hidden="true">→</span>
          </Link>
          <Link href={cover ? "#architecture" : releasePath}>
            {cover ? "See the architecture" : "Explore the engineering"} →
          </Link>
        </div>
        <small>
          {cover
            ? "Erdal Kilic · Senior SDET · Independent project"
            : "Synthetic rebate experiment · 10,001 prices checked · 0 mismatches after repair"}
        </small>
      </div>
    </section>
  );
}
