import Link from 'next/link';
import ArtPreview from '@/components/art/ArtPreview';
import {connections} from './works';
import StudyNavigation from '@/components/StudyNavigation';
import ArtRoomFrame from '@/components/art/ArtRoomFrame';
import {artEditorial} from '@/lib/art/editorial';
import {publicPageMetadata} from '@/lib/public-metadata';
import '../art-room.css';
export const metadata=publicPageMetadata('/study/art/essays','Essays & Ideas | The Art Room','Read across the collection through patronage, portraiture, care, modernity and abstraction.');
export default function EssaysPage(){return <ArtRoomFrame><StudyNavigation/><nav className="art-trail" aria-label="Art Room breadcrumb"><Link href="/study/art">← Art Room</Link></nav><header className="art-detail-heading"><p className="art-kicker">ESSAYS & IDEAS</p><h1>Connections worth considering.</h1><p>What can a face tell us? How do you paint the speed of a train? Each essay brings three paintings together.</p></header><div className="art-reading-cards">{Object.entries(artEditorial.essays).map(([id,e])=><article key={id}><ArtPreview works={connections[id]}/><p className="art-kicker">{e.minutes} MIN READ</p><h2><Link href={`/study/art/essays/${id}`}>{e.title} →</Link></h2><p>{e.lead}</p></article>)}</div></ArtRoomFrame>;}
