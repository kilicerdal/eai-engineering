import Link from 'next/link';
import StudyNavigation from '@/components/StudyNavigation';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import {ArtThumbnail} from '@/components/art/ArtCollection';
import {artPaintings} from '@/lib/art/collection';
import {artVocabulary} from '@/lib/art/vocabulary';
import {publicPageMetadata} from '@/lib/public-metadata';
import '../art-room.css';
import '../catalogue.css';

export const metadata=publicPageMetadata('/study/art/vocabulary','A Vocabulary Grounded in Paintings | The Art Room','Use precise visual terms to describe composition, light, surface and viewpoint through examples from the collection.','/social/art-card');

function SurfaceSample({term}:{term:string}) {
  if(term!=='Glazing'&&term!=='Impasto')return null;
  return <figure className="art-surface-sample">
    <svg aria-hidden="true" viewBox="0 0 132 52" fill="none">
      <rect width="132" height="52" fill="#e6dcc5"/>
      {term==='Glazing'?<>
        <path fill="#c5882b" d="M4 16L91 5 87 40 6 47 9 40Z"/>
        <path fill="#164850" opacity=".62" d="M42 6L128 12 124 44 45 38 48 28Z"/>
        <path stroke="#fff1b6" strokeWidth=".9" opacity=".69" d="M9 21L90 10M45 12L126 18M45 16L125 21M9 43L87 37"/>
      </>:<>
        <defs>
          <linearGradient id="art-paste" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop stopColor="#a65e26"/><stop offset=".31" stopColor="#e2a14a"/><stop offset=".47" stopColor="#fff0b4"/>
            <stop offset=".59" stopColor="#cb6b26"/><stop offset="1" stopColor="#7d3c1c"/>
          </linearGradient>
        </defs>
        <g transform="translate(4 12) rotate(-6 64 16)">
          <path fill="#602906" opacity=".28" d="M4 18Q48 36 126 0Q120 19 111 24Q37 43 11 32Z"/>
          <path fill="url(#art-paste)" d="M0 8Q41-8 85 1Q110 6 124 0L119 15Q87 30 40 24L7 27Z"/>
          <path stroke="#ffedbf" strokeWidth="2" d="M5 10Q29 3 72 9T119 6M9 14Q37 8 53 14"/>
          <path stroke="#88421b" strokeWidth="1.4" d="M15 20Q36 12 64 17T115 12"/>
        </g>
      </>}
    </svg>
    <figcaption>Illustration · {term==='Glazing'?'Translucent paint over ochre':'A raised stroke casts a shadow'}</figcaption>
  </figure>;
}

export default function Vocabulary(){
  return <ArtRoomFrame>
    <StudyNavigation/>
    <nav className="art-trail"><Link href="/study/art">← Back to the Art Room</Link></nav>
    <section className="art-vocabulary">
      <p className="art-kicker">WORDS THAT HELP YOU LOOK</p>
      <h1>A vocabulary, grounded in paintings.</h1>
      <p>Find a passage of paint that catches the light, or a shape framed by empty space. Which word helps you describe it?</p>
      <nav aria-label="Visual vocabulary terms">
        {artVocabulary.map(v=><a key={v.term} href={'#term-'+v.id}>{v.term}<span aria-hidden="true">↓</span></a>)}
      </nav>
      <div>{artVocabulary.map(v=>{
        const p=artPaintings.find(p=>p.id===v.id)!;
        return <article id={'term-'+v.id} key={v.term}>
          <Link href={'/study/art/painting/'+p.id}><ArtThumbnail painting={p}/></Link>
          <div>
            <h2>{v.term}</h2>
            <SurfaceSample term={v.term}/>
            <p>{v.meaning}</p>
            <h3>Try it here</h3>
            <p>{v.look}</p>
            <Link href={'/study/art/painting/'+p.id}>{p.title} →</Link>
          </div>
        </article>;
      })}</div>
      <aside>
        <h2>A term is a starting point.</h2>
        <p>These definitions are editorial explanations. The examples invite visual comparison, not a laboratory diagnosis of paint layers.</p>
        <a href="https://www.nga.gov/research/publications/technical-glossary" target="_blank" rel="noreferrer">National Gallery of Art technical glossary ↗</a>
      </aside>
    </section>
  </ArtRoomFrame>;
}
