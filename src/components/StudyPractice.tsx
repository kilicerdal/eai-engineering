"use client";

import { useEffect, useRef, useState } from "react";
import { useSavedStudyArray } from "@/components/useSavedStudyArray";
import StudyLearningPlan from "@/components/StudyLearningPlan";
import {
  practiceQuestions, practiceTracks, normalizePracticeAttempts, normalizePracticeTrack,
  nextPracticeQuestion, practiceSummary,
  type PracticeAttempt, type PracticeTrack,
} from "@/lib/study-practice";

const STORAGE_KEY = "eai-study-practice-v1";
const TRACK_KEY = "eai-study-practice-track-v1";

export default function StudyPractice() {
  const [track, setTrack] = useState<PracticeTrack>("math");
  const [questionId, setQuestionId] = useState(practiceQuestions[0].id);
  const {items:attempts,setItems:setAttempts,ready,warning}=useSavedStudyArray<PracticeAttempt>(STORAGE_KEY,normalizePracticeAttempts);
  const initialized=useRef(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    if(!ready||initialized.current)return;
    initialized.current=true;
    let initialTrack:PracticeTrack="math",available=true;
    try{initialTrack=normalizePracticeTrack(localStorage.getItem(TRACK_KEY));}catch{available=false;}
    queueMicrotask(()=>{setTrack(initialTrack);setQuestionId(nextPracticeQuestion(initialTrack,attempts).id);setStorageAvailable(available);setHydrated(true);});
  },[ready,attempts]);

  const trackQuestions = practiceQuestions.filter(item => item.track === track);
  const questionIndex = trackQuestions.findIndex(item => item.id === questionId);
  const question = trackQuestions[questionIndex];
  const { equation } = question;
  const summary = practiceSummary(track, attempts);
  const correct = selected === question.answerIndex;

  function openQuestion(id: string) {
    setQuestionId(id); setSelected(null); setHintsUsed(0); setSubmitted(false);
  }
  function practiceInWorkspace(id: string) {
    openQuestion(id);
    window.requestAnimationFrame(() => {
      document.getElementById("practice-question-title")?.focus();
    });
  }
  function changeTrack(value: PracticeTrack) {
    try{localStorage.setItem(TRACK_KEY,value);}catch{setStorageAvailable(false);}
    setTrack(value); openQuestion(nextPracticeQuestion(value, attempts).id);
  }
  function checkAnswer() {
    if (selected === null || submitted) return;
    setAttempts(previous => [...previous, {
      questionId: question.id, selectedIndex: selected, hintsUsed, submittedAt: Date.now(),
    }]);
    setSubmitted(true);
  }
  function discussWithTutor() {
    const prompt = `Subject: ${practiceTracks[question.track]}\nHelp me understand this practice question: ${question.prompt}\n${question.code || ""}\nMy answer: ${selected === null ? "Not attempted yet" : question.choices[selected]}.\n${submitted ? `The practice explanation was: ${question.explanation}` : "Give me a hint without revealing the answer."}`;
    window.dispatchEvent(new CustomEvent("eai-study-prompt", { detail: { subject: question.track, message: prompt, title: question.title, goal: question.prompt } }));
  }

  return (
    <section id="practice-lab" aria-labelledby="practice-heading" className="border-t border-white/10 bg-slate-950/40 py-6">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="practice-heading" className="sr-only">Guided Practice</h2>
        <div className="study-pace">
        <label className="text-xs font-medium text-slate-300">Practice track
          <select aria-label="Practice track" value={track} disabled={!hydrated} onChange={event => { changeTrack(event.target.value as PracticeTrack); }} className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-3 text-sm text-white">
            {Object.entries(practiceTracks).map(([value,label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
          <div>
            <p>{hydrated ? summary.tried : '–'} of {summary.total} tried</p>
            <progress aria-label="Questions tried in this track" value={hydrated ? summary.tried : undefined} max={summary.total}/>
          </div>
          <a href="#guided-plan">Your guided plan ↓</a>
        </div>
        {warning&&<p role="status" className="my-3 text-amber-200">{warning}</p>}
        {!storageAvailable && <p role="status" className="my-3 text-amber-200">Browser storage is unavailable. This session’s results may not be saved.</p>}
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_270px]">
          <div id="practice-question" tabIndex={-1} role="region" aria-label="Practice question workspace" className="min-w-0 scroll-mt-6 rounded-2xl border border-cyan-400/20 bg-[#101827] p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 md:p-8">
            <label className="practice-locator">
              <span aria-hidden="true">{String(questionIndex + 1).padStart(2, "0")}</span>
              <span aria-hidden="true">{question.title}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <select aria-label="Practice question" value={questionId} disabled={!hydrated} onChange={event => openQuestion(event.target.value)}>
                {trackQuestions.map((item, index) => <option key={item.id} value={item.id}>{index + 1}. {item.title}</option>)}
              </select>
            </label>
            <h3 id="practice-question-title" tabIndex={-1} className="scroll-mt-6 mt-5 text-xl text-white">
              {equation ? <>
                <span className="sr-only">{question.prompt}</span>
                <span className="practice-equation" aria-hidden="true">
                  <span>Solve for <var>x</var></span>
                  <span>{equation.coefficient}<var>x</var> {equation.constant < 0 ? "−" : "+"} {Math.abs(equation.constant)} = {String(equation.result).replace("-", "−")}</span>
                </span>
              </> : question.prompt}
            </h3>
            {question.code && <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-slate-950 p-4 text-sm text-cyan-100"><code>{question.code}</code></pre>}
            <fieldset className="mt-3 grid gap-2 md:mt-6 md:gap-3" data-compact={question.choices.every(text=>text.length<=8)} disabled={!hydrated || submitted}>
              <legend className="sr-only">Choose your answer</legend>
              {question.choices.map((choice, index) => (
                <label key={`${question.id}-${index}`} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 md:p-3 text-sm leading-6 transition ${selected === index ? "border-cyan-300 bg-cyan-300/10 text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}>
                  <input type="radio" name={`answer-${question.id}`} checked={selected === index} onChange={() => setSelected(index)} className="mt-1.5 shrink-0 accent-cyan-300" />
                  <span>{choice}</span>
                </label>
              ))}
            </fieldset>
            {hintsUsed > 0 && <div className="mt-5 rounded-xl border border-cyan-300/15 bg-cyan-300/5 p-4" aria-live="polite">
              {question.hints.slice(0, hintsUsed).map((hint, index) => <p key={hint} className="mt-1 text-sm leading-6 text-cyan-100"><strong>Hint {index + 1}:</strong> {hint}</p>)}
            </div>}
            {submitted && <div role="status" className={`mt-5 rounded-xl border p-4 ${correct ? "border-emerald-300/30 bg-emerald-300/5" : "border-amber-300/30 bg-amber-300/5"}`}>
              <p className={`font-semibold ${correct ? "text-emerald-200" : "text-amber-200"}`}>{correct ? "Correct. Here’s the reasoning." : "Not quite. Let’s review the reasoning."}</p>
              {!correct && <p className="mt-2 text-sm text-white">Correct answer: {question.choices[question.answerIndex]}</p>}
              <p className="mt-2 text-sm leading-7 text-slate-200">{question.explanation}</p>
              {question.source && <a href={question.source.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-cyan-300 underline underline-offset-4">Reference: {question.source.title} ↗</a>}
            </div>}
            <div className="mt-3 flex flex-wrap gap-2 md:mt-6 md:gap-3">
              {!submitted ? <>
                <button type="button" disabled={!hydrated || selected === null} onClick={checkAnswer} className="rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-40">Check answer</button>
                <button type="button" disabled={!hydrated || hintsUsed === question.hints.length} onClick={() => setHintsUsed(value => value + 1)} className="rounded-xl border border-white/20 px-4 py-3 text-sm text-white disabled:opacity-40">{hintsUsed === question.hints.length ? "All hints shown" : "Show a hint"}</button>
              </> : <button type="button" onClick={() => practiceInWorkspace(nextPracticeQuestion(track, attempts, question.id).id)} className="rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950">Next question →</button>}
              <a href={hydrated ? "#ai-assistant" : undefined} aria-disabled={!hydrated} onClick={hydrated ? discussWithTutor : undefined} className="rounded-xl border border-white/20 px-4 py-3 text-sm text-slate-200">Discuss with tutor</a>
            </div>
          </div>
          <aside className="practice-score">
            <p className="studio-eyebrow">FIRST ATTEMPTS</p>
            <h3>{practiceTracks[track]}</h3>
            <dl>
              <div><dt>Correct on first attempt</dt><dd>{hydrated ? summary.firstTryCorrect : '–'}</dd></div>
              <div><dt>First attempt correct without hints</dt><dd>{hydrated ? summary.independentCorrect : '–'}</dd></div>
            </dl>
            <p>Only first attempts in this browser count here. Use them to choose what to revisit.</p>
          </aside>
        </div>
        <StudyLearningPlan track={track} attempts={attempts} ready={hydrated} onPractice={practiceInWorkspace} />
      </div>
    </section>
  );
}
