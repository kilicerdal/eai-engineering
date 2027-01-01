"use client";
import { useEffect, useRef, useState } from "react";

const shortcuts: Record<string, [string, string][]> = {
  penny: [["sweep", "Compare 10,001 prices"]],
  cases: [["release-note", "Release note"]],
  evidence: [["executions", "Execution breakdown"], ["verification-scope", "Verification scope"]],
  implementation: [["expected-results", "Independent checks"], ["affordability", "Affordability"], ["execution", "Review and execution"]],
};

function closeAfterJump(event: React.MouseEvent<HTMLAnchorElement>) {
  const list = event.currentTarget.closest("details");
  if (list) requestAnimationFrame(() => { list.open = false; });
}

export default function Chapters({ chapters, paths }: { chapters: string[][]; paths: string[][] }) {
  const [current, setCurrent] = useState(0);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    // A direct link can land before fonts and the sticky bar finish sizing.
    // Only correct a heading still obscured by the bar, never a reader's later scroll.
    const hash = location.hash;
    const target = document.getElementById(hash.slice(1));
    let cancelled = false;
    const cancel = () => { cancelled = true; };
    const inputs = ["pointerdown", "wheel", "keydown", "touchstart"];
    if (target?.matches(".ri-page h3[id]")) {
      inputs.forEach(type => window.addEventListener(type, cancel, {once:true, passive:true}));
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        if (cancelled || location.hash !== hash || !bar.current) return;
        const gap = target.getBoundingClientRect().top - bar.current.getBoundingClientRect().bottom;
        if (gap < 16 && gap > -window.innerHeight / 2)
          target.scrollIntoView({block:"start", behavior:"instant"});
      }));
    }
    const sections = chapters.map(([id]) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      let index = 0;
      sections.forEach((item, i) => {
        if (item && item.getBoundingClientRect().top <= window.innerHeight * .35) index = i;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
        index = chapters.length - 1;
      setCurrent(index);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => { if (section) observer.observe(section); });
    const size = new ResizeObserver(([entry]) => {
      const height = entry.target.getBoundingClientRect().height;
      entry.target.parentElement?.style.setProperty("--chapter-height", height + "px");
    });
    if (bar.current) size.observe(bar.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancel();
      inputs.forEach(type => window.removeEventListener(type, cancel));
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters]);

  const previous = chapters[current - 1];
  const next = chapters[current + 1];
  const jumps = shortcuts[chapters[current][0]];
  const index = (
    <div className="ri-index">
      {chapters.map(([id, title], i) => (
        <a key={id} href={"#" + id} aria-current={current === i ? "location" : undefined}
          onClick={closeAfterJump}>
          <span>{String(i + 1).padStart(2, "0")}</span> <span className="ri-chapter-name">{title}</span>
        </a>
      ))}
    </div>
  );
  return (
    <nav className="chapter-bar" ref={bar} aria-label="Release Intelligence chapters">
      <a href={previous ? "#" + previous[0] : "#ri-top"}
        aria-label={previous ? "Previous chapter · " + previous[1] : "Back to top"}>
        {previous ? "↑ Prev" : "↑ Top"}
      </a>
      <details
        onToggle={e => {
          if (e.currentTarget.open && e.currentTarget.lastElementChild!.getBoundingClientRect().bottom > innerHeight)
            bar.current?.scrollIntoView({block:"start", behavior:"instant"});
        }}
        onKeyDown={e => {
          if (e.key === "Escape") {
            e.currentTarget.open = false;
            e.currentTarget.querySelector("summary")?.focus();
          }
        }}
        onBlur={e => {
          // WebKit can send a null relatedTarget before a tapped link activates.
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
        }}
      >
        <summary>
          <small>{current + 1} / {chapters.length}</small>　<strong>{chapters[current][1]}</strong>
          <span>Reading paths<span> &amp; chapters</span></span>
        </summary>
        <div>
          {jumps && <div className="ri-jumps">
            <strong className="ri-meta">In this chapter</strong>
            {jumps.map(([id, name]) => <a key={id} href={"#" + id} onClick={closeAfterJump}>{name} ↓</a>)}
          </div>}
          <strong className="ri-meta">Choose a reading path</strong>
          {paths.map(([href, label]) => <a key={href} href={href} onClick={closeAfterJump}>{label}</a>)}
          {previous && next && <a href="#ri-top" onClick={closeAfterJump}>Back to top ↑</a>}
          {index}
        </div>
      </details>
      <a href={next ? "#" + next[0] : "#ri-top"}
        aria-label={next ? "Next · " + next[1] : "Back to top"}>
        {next ? <>Next<span> · {next[1]}</span> ↓</> : "Top ↑"}
      </a>
      {index}
      <progress value={current + 1} max={chapters.length} aria-label="Current chapter" />
    </nav>
  );
}
