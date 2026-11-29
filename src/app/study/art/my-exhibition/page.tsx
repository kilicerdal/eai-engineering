import {ArtMyArtLinks} from '@/components/art/ArtMyArt';
import Link from 'next/link';import ArtRoomFrame from '@/components/art/ArtRoomFrame';import StudyNavigation from '@/components/StudyNavigation';import ArtPersonalExhibition from '@/components/art/ArtPersonalExhibition';import '../art-room.css';
import {privatePageMetadata} from '@/lib/public-metadata';
export const metadata=privatePageMetadata('My Personal Exhibition | The Art Room','Arrange a private sequence of saved artworks and notes for a personal gallery visit. Your exhibition remains in this browser.');
export default function Page(){return <ArtRoomFrame><StudyNavigation/><ArtMyArtLinks/><nav className="art-trail"><Link href="/study/art">← Back to the Art Room</Link></nav><ArtPersonalExhibition/></ArtRoomFrame>;}
