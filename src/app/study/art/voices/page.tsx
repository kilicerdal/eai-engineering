import Link from 'next/link';
import StudyNavigation from '@/components/StudyNavigation';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import {publicPageMetadata} from '@/lib/public-metadata';
import reviews from '../../../../../data/art/research/manual-reviews.json';
import voices from '../../../../../data/art/research/primary-voices.json';
import '../art-room.css';
import '../catalogue.css';

export const metadata=publicPageMetadata('/study/art/voices','Primary Voices | The Art Room','Short sourced passages from artists and historical documents, with context, transmission notes and limits on interpretation.','/social/art-card');

export default function Voices(){
  return <ArtRoomFrame>
    <StudyNavigation/>
    <nav className="art-trail"><Link href="/study/art">← Art Room</Link><Link href="/study/art/research">Studies & conservation →</Link></nav>
    <section className="art-voices">
      <p className="art-kicker">LETTERS &amp; STATEMENTS</p>
      <h1>Primary voices.</h1>
      <p>Who was the artist speaking to? Read the words in context, then look for a detail in the painting that complicates the account.</p>
      {voices.map(v=>{
        const [date,context] = v.date.split(' · ');
        return <article key={v.artist} className="art-letter">
          <div className="art-letter-date">{date}{context&&<small>{context}</small>}</div>
          <div>
            <p className="art-kicker">{v.type}</p>
            <h2>{v.artist}</h2>
            <blockquote><p>“{v.quote}”</p></blockquote>
            <div className="art-letter-notes">
              <p>{v.context}</p>
              <p><a href={v.source} target="_blank" rel="noreferrer">{v.sourceTitle} ↗</a>{v.corroboration&&<> · <a href={v.corroboration} target="_blank" rel="noreferrer">Institutional quotation context ↗</a></>}</p>
              <details>
                <summary>Quotation check and transmission</summary>
                <p>{reviews.records.find(r=>r.work===v.work)?.method}</p>
                <p>Compared 2026-11-21. A short excerpt retains the wording shown by the cited edition or institution. Translations and later institutional quotations are identified above. Read the complete passage before treating it as a statement about the whole career.</p>
              </details>
              <h3>What this passage cannot establish</h3>
              <p>{v.limit}</p>
              {v.companion&&<aside className="art-passage-link">
                <h3>A companion perspective · {v.companion.name}</h3>
                <p className="art-small">{v.companion.date}</p>
                <p>{v.companion.text}</p><p>{v.companion.limit}</p>
                <a href={v.companion.source} target="_blank" rel="noreferrer">Read the companion evidence ↗</a>
              </aside>}
              <Link href={'/study/art/painting/'+v.work}>Return to the related study →</Link>
            </div>
          </div>
        </article>;
      })}
    </section>
  </ArtRoomFrame>;
}
