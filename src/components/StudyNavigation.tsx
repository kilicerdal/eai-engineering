'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { accountConfigured } from '@/lib/study-account';
import RoomWayfinding from './RoomWayfinding';
import {StudyTools} from '@/components/StudioSearch';
import BrandWordmark from './BrandWordmark';

const primary = [
  ['AI Tutor', '/study/tutor'], ['Reading Room', '/study/reading'],
  ['Art Room', '/study/art'], ['Curiosity Room', '/study/curiosity'],
  ['Nobel Stories', '/study/nobel'], ['Certification Studio', '/study/certifications'],
];
const groups = [
  { label: 'Your studies', links: [
    ['My learning', '/study#my-learning'], ['Saved work', '/your-space'],
    ['Your Materials', '/study/materials'], ['Writing Studio', '/study/writing'],
    ...(accountConfigured ? [['Account', '/study/account']] : []),
  ] },
  { label: 'Explore and practice', links: [
    ['Guided journeys', '/study/journeys'], ['Exam preparation', '/study/exams'],
    ['Great Discoveries', '/study/curiosity/discoveries'], ['Key terms', '/study/glossary'],
  ] },
  { label: 'Orientation', links: [
    ['Start here', '/start'], ['Help', '/guide'], ['← eAI Engineering', '/'],
  ] },
];

export default function StudyNavigation({ overlay = false }: { overlay?: boolean }) {
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [hash, setHash] = useState('');
  function close() {
    setMenuOpen(false);
    setMore(false);
  }
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    queueMicrotask(sync);
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, [path]);
  useEffect(() => {
    if (!menuOpen && !more) return;
    const outside = (event: MouseEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('click', outside);
    return () => document.removeEventListener('click', outside);
  }, [menuOpen, more]);

  if (path === '/study/art' || path.startsWith('/study/art/')) return null;

  // Match the most specific room, including a story nested under Curiosity.
  const active = [...primary, ...groups.flatMap(group => group.links)]
    .map(([, href]) => href)
    .filter(href => path + hash === href || path === href || (href !== '/study' && path.startsWith(href + '/')))
    .sort((a, b) => b.length - a.length)[0];

  function current(href: string) {
    if (active === href) return href.includes('#') ? 'location' : 'page';
  }
  function roomLink([name, href]: string[]) {
    const anchor = href.split('#')[1];
    return <Link key={href} href={href} aria-current={current(href)}
      onClick={() => { if (anchor) setHash('#' + anchor); close(); }}>{name}</Link>;
  }

  return <>
    <header ref={header} className={`studio-nav studio-nav-simple ${overlay ? 'studio-nav-overlay' : ''}`}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => {
        if (e.key !== 'Escape') return;
        if (more) {
          setMore(false);
          document.getElementById('study-more-toggle')?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          document.getElementById('study-menu-toggle')?.focus();
        }
      }}>
      <a className="studio-skip-link" href="#study-main-content">Skip to this page’s main content</a>
      <Link href="/study" onClick={close} className="studio-brand" aria-label="dAI Learning Studio home">
        <BrandWordmark name="dAI" descriptor="Learning Studio"/>
      </Link>
      <button id="study-menu-toggle" className="studio-menu-toggle" aria-expanded={menuOpen} aria-controls="study-navigation-links"
        onClick={() => { setMenuOpen(!menuOpen); setMore(false); }}>
        {menuOpen ? 'Close' : 'Menu'}<span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
      </button>
      <nav id="study-navigation-links" data-open={menuOpen} aria-label="Study navigation">
        {primary.map(roomLink)}
        <details className="studio-more" open={more} onToggle={e => setMore(e.currentTarget.open)}>
          <summary id="study-more-toggle">More</summary>
          <div className="studio-more-links">
            <StudyTools onViewChange={()=>{
              close();
              requestAnimationFrame(()=>{
                const menu=document.getElementById('study-menu-toggle');
                (menu?.offsetWidth?menu:document.getElementById('study-more-toggle'))?.focus();
              });
            }}/>{groups.map(group => <div key={group.label}>
              <strong>{group.label}</strong>{group.links.map(roomLink)}
            </div>)}
          </div>
        </details>
      </nav>
    </header>
    <RoomWayfinding studio/>
    <span id="study-main-content" tabIndex={-1} className="sr-only"/>
  </>;
}
