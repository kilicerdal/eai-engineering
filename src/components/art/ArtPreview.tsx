import {artArtists} from '@/lib/art/artists';
import Link from 'next/link';
import {artPaintings} from '@/lib/art/collection';

// Index illustrations use only local works that require no subject notice.
// The full study retains the object record, credit and viewing controls.
export default function ArtPreview({works}: {works: string[]}) {
  const work = works.map(id => artPaintings.find(p => p.id === id))
    .find(p => p?.image && p.thumbnail && !p.contentNote);
  if (!work) return null;

  return <figure className="art-index-preview">
    <Link href={`/study/art/painting/${work.id}`} aria-label={`Study ${work.title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Local thumbnails already preserve the original dimensions. */}
      <img src={work.thumbnail} width={work.width} height={work.height}
        alt={work.alt} loading="lazy" decoding="async"/>
    </Link>
    <figcaption>{work.maker ?? artArtists.find(a => a.id === work.artist)?.name} · <cite>{work.title}</cite> · {work.date}</figcaption>
  </figure>;
}
