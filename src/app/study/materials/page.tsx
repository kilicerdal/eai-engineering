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
      <div className="library-page-intro"><p className="studio-eyebrow">THE PERSONAL LIBRARY</p><h1>Your <em>library</em></h1><p>Check each answer against your source.</p><StudyGuide section="Personal library">Open “Add materials” to upload a file or paste notes. Inspect the extracted text, then save it. Choose a learning mode and ask a question. Open a citation to read the surrounding lines.</StudyGuide></div>
      <CourseMaterials />
      <p className="mt-8 text-xs leading-6 text-slate-500">AI answers can contain mistakes. Compare each claim with the original passage. This browser stores your materials locally.</p>
    </section>
  </main>;
}
