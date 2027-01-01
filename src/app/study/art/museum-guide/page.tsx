import Link from 'next/link';import StudyNavigation from '@/components/StudyNavigation';import ArtRoomFrame from '@/components/art/ArtRoomFrame';import ArtMuseumGuide from '@/components/art/ArtMuseumGuide';import '../art-room.css';
import './field-guide.css';
export default function Guide(){return <ArtRoomFrame><StudyNavigation/><nav className="art-trail"><Link href="/study/art">← Art Room</Link></nav><ArtMuseumGuide/></ArtRoomFrame>}
import {publicPageMetadata} from '@/lib/public-metadata';
export const metadata=publicPageMetadata('/study/art/museum-guide','Prepare for a Museum Visit | The Art Room','A compact, printable looking guide with selected works, questions to carry through a gallery and space for personal notes.','/social/art-card');
