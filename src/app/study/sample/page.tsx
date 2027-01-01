import Link from "next/link";
import StudyNavigation from "@/components/StudyNavigation";
import "../workspaces.css";
import SampleLesson from "@/components/SampleLesson";

export const metadata = { title: "Five-minute algebra lesson | dAI Learning Studio" };

export default function SamplePage() {
  return <main className="studio-materials algebra-sample min-h-screen">
    <StudyNavigation/>
    <section className="mx-auto max-w-2xl px-4 py-7 sm:px-6 sm:py-12">
      <p className="studio-eyebrow">FIVE-MINUTE SAMPLE LESSON</p>
      <h1 className="my-4 font-serif text-4xl">Keep an equation <em>balanced.</em></h1>
      <p>Solve two problems. Use a hint if you get stuck, then compare your results. This sample stays in this tab for the session.</p>
      <SampleLesson>
        <Link href="/study?from=algebra-sample#ai-assistant" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Discuss this sample with your AI Tutor&nbsp;→</Link>
      </SampleLesson>
    </section>
  </main>;
}
