import {ArtMyArtLinks} from '@/components/art/ArtMyArt';
import Link from 'next/link';import ArtRoomFrame from '@/components/art/ArtRoomFrame';import StudyNavigation from '@/components/StudyNavigation';import ArtStudyNotebook from '@/components/art/ArtStudyNotebook';import '../art-room.css';
import {privatePageMetadata} from '@/lib/public-metadata';
export const metadata=privatePageMetadata('My Study Notebook | The Art Room','A private notebook for your Art Room observations, reading notes and saved passages. Entries remain in this browser unless you export them.');
export default function Notebook(){return <ArtRoomFrame><StudyNavigation/><ArtMyArtLinks/><nav className="art-trail"><Link href="/study/art">← Back to the Art Room</Link></nav><ArtStudyNotebook/></ArtRoomFrame>;}
