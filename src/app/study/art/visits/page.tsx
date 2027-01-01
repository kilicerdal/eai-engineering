import Link from 'next/link';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import ArtVisitChooser,{type ArtVisitChoice} from '@/components/art/ArtVisitChooser';
import {publicPageMetadata} from '@/lib/public-metadata';
import {artTours} from '@/lib/art/looking';
import {artExhibitions} from '@/lib/art/exhibitions';
import depth from '../../../../../data/art/research/looking-room.json';
import {visitColors} from './visit-colors';
import '../art-room.css';

export const metadata=publicPageMetadata('/study/art/visits','Guided Visits | The Art Room','Choose a self-paced route through selected paintings, with short stops, visual questions and room to make your own connections.','/social/art-card');

export default function Visits(){
  const visits:ArtVisitChoice[]=[
    ...artTours.map(t=>({
      id:'tour-'+t.id, title:t.title, intro:t.intro, href:'/study/art/trail/'+t.id,
      kind:'short' as const, duration:t.ids.length===3?'5 minutes':'8–10 minutes', colors:visitColors(t.ids),
    })),
    ...depth.routes.map(r=>({
      id:'question-'+r.id, title:r.title, intro:r.intro, href:'/study/art/questions/'+r.id,
      kind:'question' as const, duration:'10–20 minutes', colors:visitColors(r.works.map(w=>w.id)),
    })),
    ...artExhibitions.map(e=>({
      id:'exhibition-'+e.id, title:e.title, intro:e.intro, href:'/study/art/exhibitions/'+e.id,
      kind:'exhibition' as const, duration:'Short or full visit', colors:visitColors(e.works.map(w=>w.id)),
    })),
  ];
  return <ArtRoomFrame>
    <section className="art-hub">
      <p className="art-kicker">A SMALL VISIT, AT YOUR PACE</p>
      <h1>Follow one question.</h1>
      <p className="art-editorial-lead">Choose a short introduction or stay with a connected argument. No timer, test or required response.</p>
      <div className="art-visit-start">
        <Link className="art-primary" href="/study/art/trail/five-minutes">Start with a five-minute visit →</Link>
        <p className="art-small">Times estimate reading. Take as long as you want with the artwork.</p>
      </div>
      <ArtVisitChooser visits={visits}/>
      <p><Link href="/study/art/my-art">Resume a saved visit in My Art →</Link> · <Link href="/study/art/my-exhibition">Arrange your own exhibition →</Link></p>
    </section>
  </ArtRoomFrame>;
}
