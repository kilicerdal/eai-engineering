import './archive.css';
import './documents.css';
import StudyGuide from "@/components/StudyGuide";
import StudyNavigation from "@/components/StudyNavigation";
import "../workspaces.css";
import CourseMaterials from "@/components/CourseMaterials";
import {privatePageMetadata} from '@/lib/public-metadata';

export const metadata=privatePageMetadata('Your Library | dAI Learning Studio','Bring your own files and notes to study privately in this browser. Your materials and saved questions are not public.');

export default function MaterialsPage() {
  return <main className="studio-materials">
    <StudyNavigation />
    <section className="mx-auto max-w-[1198px] px-4 pb-20 pt-6 sm:px-6">
      <div className="library-page-intro"><p className="studio-eyebrow">THE PERSONAL LIBRARY</p><h1>Your <em>library</em></h1><p>Ask questions and check each citation.</p><StudyGuide section="Personal library">Open “Add materials” to upload a readable file or paste notes. Choose a learning mode and ask about your source. Open the cited passage to check the answer in context.</StudyGuide></div>
      <CourseMaterials />
      <p className="mt-8 text-xs leading-6 text-slate-500">AI explanations can contain mistakes. Source links help you check the evidence. Materials are stored in this browser and are not synced across devices.</p>
    </section>
  </main>;
}
