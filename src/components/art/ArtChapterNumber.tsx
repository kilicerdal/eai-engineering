'use client';
import {useEffect, useRef, useState} from 'react';

// Follow the visible section independently of whether reading progress is saved.
export default function ArtChapterNumber() {
  const marker = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(1);
  useEffect(() => {
    const chapters = marker.current?.closest('article')?.querySelectorAll('.art-editorial-body > section');
    if (!chapters?.length) return;
    const sections = Array.from(chapters);
    const observer = new IntersectionObserver(() => {
      const index = sections.findIndex(section => section.getBoundingClientRect().bottom > 100);
      setCurrent(index === -1 ? sections.length : index + 1);
    }, {rootMargin:'-100px 0px 0px'});
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <span className="art-chapter-number" aria-hidden="true" ref={marker}>{String(current).padStart(2,'0')}</span>;
}
