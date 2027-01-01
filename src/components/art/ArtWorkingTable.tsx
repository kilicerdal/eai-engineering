import 'server-only';
import Link from 'next/link';
import { HeadStudy } from './ArtStudyFigures';
import { artPaintings } from '@/lib/art/collection';
import { artArtists } from '@/lib/art/artists';
import { paperStudyHref } from '@/lib/art/paper-viewing';
import acquisition from '../../../data/art/research/on-paper-acquisition.json';
import ArtPaperConnectionImage from './ArtPaperConnectionImage';

type Table = {
  sheets: [number, string][];
  painting: string;
  question: string;
  context: string;
};

// These groups compare visual decisions across separate works. A shared
// artist or subject alone cannot establish a preparatory sequence.
const tables: Partial<Record<string, Table>> = {
  leonardo: {
    sheets: [[1, 'Composition sketches · Virgin and Child'], [2, 'Head of the Virgin']],
    painting: 'leonardo-04',
    question: 'Follow the tilt of the head. Where does your eye travel next in each group?',
    context: 'The sketches explore a related grouping. The Met links the later head study to the Virgin and Child with Saint Anne.',
  },
  michelangelo: {
    sheets: [[1, 'Design for the tomb of Julius II'], [2, 'Studies for the Libyan Sibyl']],
    painting: 'michelangelo-02',
    question: 'Compare the weight of a figure framed by architecture with the twist of a shoulder in chalk. How does Adam rest his weight?',
    context: 'The tomb was a separate commission. The Sibyl and Adam occupy different parts of the Sistine Chapel ceiling.',
  },
  raphael: {
    sheets: [[2, 'Madonna and Child with Saint John'], [3, 'Studies of the Christ Child']],
    painting: 'raphael-05',
    question: 'Trace the arms of the children. How does a small bird draw the figures together in the painting?',
    context: 'One drawing studies the Madonna in the Meadow. The second explores poses for a Holy Family composition painted with workshop assistance.',
  },
  rembrandt: {
    sheets: [[1, 'Woman Reading'], [2, 'Study Sheet with Three Women and a Boy']],
    painting: 'rembrandt-06',
    question: 'Look for a lowered gaze, then a turned head. Which figures seem to notice someone outside the picture?',
    context: 'The sheets show separate encounters with figures. In the guild portrait, a single table brings the group together.',
  },
};

export function WorkingTableLinks({ current }: { current?: string }) {
  return <nav className="art-page-shortcuts" aria-label="Artists’ working tables">
    {artArtists.filter(artist => tables[artist.id] && artist.id !== current).map(artist =>
      <Link key={artist.id} href={`/study/art/painter/${artist.id}#working-table`}>{artist.name} →</Link>
    )}
  </nav>;
}

export default function ArtWorkingTable({ artist }: { artist: string }) {
  const table = tables[artist];
  if (!table) return null;
  const painting = artPaintings.find(p => p.id === table.painting && p.artist === artist);
  if (!painting?.thumbnail) return null;
  const sheets = table.sheets.map(([index, label]) => {
    const sheet = acquisition.records.find(r => r.artist === artist && r.index === index)!;
    return { ...sheet, label, alt: sheet.title + ' · ' + sheet.maker, contentNote: undefined };
  });
  const works = [...sheets, { ...painting, label: painting.title, source: painting.imageSource }];
  return <details id="working-table">
    <summary>Artist’s working table · two drawings and a painting</summary>
    <h2>{table.question}</h2>
    <div className="art-hub-cards">
      {works.map((work, index) => <figure key={work.id}>
        <p className="art-kicker">{index === 2 ? 'PAINTING' : 'DRAWING'} · {work.date}</p>
        <ArtPaperConnectionImage id={work.id} source={work.source} image={work.thumbnail}
          width={work.width} height={work.height} alt={work.alt} contentNote={work.contentNote}/>
        <figcaption>
          {artist==='leonardo' && <HeadStudy index={index}/>}
          <h3><Link href={paperStudyHref(work.id)}>{work.label} →</Link></h3>
          <a className="art-small" href={work.source} target="_blank" rel="noreferrer">{work.credit} · {work.rights} ↗</a>
        </figcaption>
      </figure>)}
    </div>
    <p style={{maxWidth:"80ch", marginBlock:"1.25rem"}}>{table.context} The records do not establish that either drawing prepared this painting.</p>
    <Link href="/study/art/on-paper/connections">Explore the documented connections →</Link>
    <WorkingTableLinks current={artist}/>
  </details>;
}
