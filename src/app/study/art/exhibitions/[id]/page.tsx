import ArtExhibitionVisit from '@/components/art/ArtExhibitionVisit';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {artExhibitions} from '@/lib/art/exhibitions';
import {exhibitionStation} from '@/components/art/exhibitionStation';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import StudyNavigation from '@/components/StudyNavigation';
import {publicPageMetadata} from '@/lib/public-metadata';
import '../../art-room.css';
import '../../catalogue.css';

export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params,e=artExhibitions.find(e=>e.id===id);return e?publicPageMetadata('/study/art/exhibitions/'+id,e.title+' | The Art Room',e.intro,'/social/art-card'):{};}
export function generateStaticParams(){return artExhibitions.map(e=>({id:e.id}));}

export default async function Exhibition({params}:{params:Promise<{id:string}>}){
  const {id}=await params,e=artExhibitions.find(e=>e.id===id);
  if(!e)notFound();
  return <ArtRoomFrame>
    <StudyNavigation/>
    <nav className="art-trail"><Link href="/study/art/exhibitions">← All small exhibitions</Link></nav>
    <section className="art-exhibition">
      <ArtExhibitionVisit id={e.id} stations={e.works.map(exhibitionStation)}
        introduction={<>
          <p className="art-kicker">A CURATED CONVERSATION</p>
          <h1>{e.title}</h1>
          <p className="art-editorial-lead">{e.intro}</p>
        </>}
        conclusion={<aside>
          <h2>What changes across the room?</h2>
          <p>{e.conclusion}</p>
          <Link href="/study/art/notebook">Keep a response in your study notebook →</Link>
          <p className="art-small">Open any painting to write a private response. The notebook gathers it here.</p>
        </aside>}
      />
    </section>
  </ArtRoomFrame>;
}
