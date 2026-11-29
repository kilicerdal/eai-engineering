import Link from 'next/link';
import StudyNavigation from '@/components/StudyNavigation';
import CuriosityRoom from './room';
import {publicPageMetadata} from '@/lib/public-metadata';
import './room.css';

export const metadata=publicPageMetadata('/study/curiosity','The Curiosity Room | dAI Learning Studio','Explore discoveries across science, nature, history and everyday life. Follow a question, inspect its source, and see where the evidence leaves uncertainty.','/social/discovery-card');
export default function Page() { return <div className="curiosity-preview"><StudyNavigation /><CuriosityRoom /><aside className="idea-entry"><Link href="/study/journeys/try?activity=discovery-experiment">Try a small, safe activity about remembering →</Link></aside></div>; }
