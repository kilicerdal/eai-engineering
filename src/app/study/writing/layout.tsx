import './draft.css';
import './revision.css';
import type {Metadata} from 'next';
import {privatePageMetadata} from '@/lib/public-metadata';

export const metadata:Metadata=privatePageMetadata('Writing Studio | dAI Learning Studio','Work on a draft and request a bounded review. Drafts are stored in your browser and are not part of a public profile.');

export default function WritingLayout({children}:{children:React.ReactNode}){return children;}
