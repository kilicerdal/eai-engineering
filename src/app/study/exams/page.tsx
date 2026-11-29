import {Suspense} from "react";
import StudyNavigation from "@/components/StudyNavigation";
import StudyExamPractice from "@/components/StudyExamPractice";
import SharedAIChat from "@/components/SharedAIChat";
import {privatePageMetadata} from '@/lib/public-metadata';
export const metadata=privatePageMetadata('Exam Preparation | dAI Learning Studio','Practice for an exam and keep your progress in this browser. This is a private learning workspace, not a public score report.');
export default function ExamPracticePage(){return <main><StudyNavigation/><Suspense fallback={<p className="exam-practice-loading" role="status">Opening your exam practice…</p>}><StudyExamPractice/></Suspense><SharedAIChat/></main>;}
