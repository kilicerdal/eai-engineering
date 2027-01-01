import {ArtMyArtLinks} from '@/components/art/ArtMyArt';
import Link from 'next/link';import ArtRoomFrame from '@/components/art/ArtRoomFrame';import StudyNavigation from '@/components/StudyNavigation';import ArtArgumentNotebook from '@/components/art/ArtArgumentNotebook';import '../art-room.css';
import '../catalogue.css';
import {privatePageMetadata} from '@/lib/public-metadata';
export const metadata=privatePageMetadata('My Passages & Arguments | The Art Room','A private, browser-saved workspace for passages and personal interpretations. Your saved writing stays on this device unless you choose to export it.');
export default function Arguments(){return <ArtRoomFrame><StudyNavigation/><ArtMyArtLinks/><nav className="art-trail"><Link href="/study/art/notebook">← My study notebook</Link><Link href="/study/art/looking-room">The Looking Room →</Link></nav><ArtArgumentNotebook/></ArtRoomFrame>}
