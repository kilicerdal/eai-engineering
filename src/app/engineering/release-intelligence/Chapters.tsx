"use client";
import { useEffect, useState } from "react";

export default function Chapters({ chapters }: { chapters: string[][] }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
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
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters]);

  const previous = chapters[current - 1];
  const next = chapters[current + 1];
  return (
    <nav className="chapter-bar" aria-label="Release Intelligence chapters">
      <a href={previous ? "#" + previous[0] : "#ri-top"}
        aria-label={previous ? "Previous chapter · " + previous[1] : "Back to top"}>
        {previous ? "↑ Prev" : "↑ Top"}
      </a>
      <details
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
        <summary>{current + 1} / {chapters.length}　{chapters[current][1]}</summary>
        <div>
          {chapters.map(([id, title], i) => (
            <a key={id} href={"#" + id} aria-current={current === i ? "location" : undefined}
              onClick={e => {
                const list = e.currentTarget.closest("details");
                if (list) requestAnimationFrame(() => { list.open = false; });
              }}>
              {i + 1}　{title}
            </a>
          ))}
        </div>
      </details>
      <a href={next ? "#" + next[0] : "#ri-top"}
        aria-label={next ? "Next chapter · " + next[1] : "Back to top"}>
        {next ? "Next ↓" : "Top ↑"}
      </a>
      <progress value={current + 1} max={chapters.length} aria-label="Current chapter" />
    </nav>
  );
}
