import Link from 'next/link';
import type { Metadata } from 'next';
import StudyNavigation from '@/components/StudyNavigation';
import CuriosityRoom from './room';
import './room.css';

export const metadata: Metadata = { title: 'The Curiosity Room | dAI Learning Studio', description: 'Explore discoveries across science, nature, history and everyday life. Follow a question, inspect its source, and see where the evidence leaves uncertainty.', robots: { index: false, follow: false }, openGraph: { title: 'The Curiosity Room | dAI Learning Studio', description: 'Explore discoveries across science, nature, history and everyday life. Follow a question, inspect its source, and see where the evidence leaves uncertainty.', images: [{ url: '/social/discovery-card', alt: 'Original dAI discovery card about observation, investigation and evidence' }] }, twitter: { card: 'summary_large_image', title: 'The Curiosity Room | dAI Learning Studio', description: 'Explore discoveries across science, nature, history and everyday life.', images: ['/social/discovery-card'] } };
export default function Page() { return <div className="curiosity-preview"><StudyNavigation /><CuriosityRoom /><aside className="idea-entry"><Link href="/study/journeys/try?activity=discovery-experiment">Try a small, safe activity about remembering →</Link></aside></div>; }
