import Link from "next/link";
import "./project-masthead.css";

export default function ProjectMasthead() {
  return <header className="project-mast">
    <Link className="project-sign" href="/" aria-label="eAI home">eAI</Link>
    <button type="button" popoverTarget="project-menu">Menu <svg aria-hidden="true" width="13" height="13" viewBox="0 0 14 14"><path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg></button>
    <nav aria-label="Main navigation" id="project-menu" popover="auto">
      {/* Native popover autofocus runs when the menu opens, never on page load. */}
      <Link href="/engineering" autoFocus>Engineering Studio</Link>
      <Link href="/engineering/projects">Projects</Link>
      <Link href="/engineering/release-intelligence">Release Intelligence</Link>
      <Link href="/start/two-minutes">Two-minute introduction</Link>
      <Link href="/#engineering">Selected work</Link>
      <Link href="/#about">About</Link>
      <Link href="/#contact">Contact</Link>
    </nav>
    <Link href="/study" aria-label="Explore dAI Learning Studio">dAI <span aria-hidden="true">→</span></Link>
  </header>;
}
