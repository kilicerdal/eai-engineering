import Link from 'next/link';
import {notFound} from 'next/navigation';
import depth from '../../../../../../data/art/research/looking-room.json';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import StudyNavigation from '@/components/StudyNavigation';
import ArtExhibitionVisit from '@/components/art/ArtExhibitionVisit';
import {exhibitionStation} from '@/components/art/exhibitionStation';
import '../../art-room.css';
import '../../catalogue.css';
import {publicPageMetadata} from '@/lib/public-metadata';
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params,r=depth.routes.find(r=>r.id===id);return r?publicPageMetadata('/study/art/questions/'+id,r.title+' | The Looking Room',r.intro,'/social/art-card'):{};}
export function generateStaticParams(){return depth.routes.map(r=>({id:r.id}));}
export default async function QuestionRoute({params}:{params:Promise<{id:string}>}){
  const {id}=await params,r=depth.routes.find(r=>r.id===id);
  if(!r)notFound();
  return <ArtRoomFrame>
    <StudyNavigation/>
    <nav className="art-trail"><Link href="/study/art/looking-room">← The Looking Room</Link></nav>
    <section className="art-exhibition">
      <ArtExhibitionVisit id={r.id} stations={r.works.map(exhibitionStation)}
        introduction={<>
          <p className="art-kicker">A QUESTION-LED EXHIBITION</p>
          <h1>{r.title}</h1>
          <p className="art-editorial-lead">{r.intro}</p>
        </>}
        conclusion={<aside className="art-route-conclusion">
          <h2>A question to leave with</h2>
          <p>{r.conclusion}</p>
          <Link href="/study/art/arguments">Keep your own reading →</Link>
        </aside>}
      />
    </section>
  </ArtRoomFrame>;
}
