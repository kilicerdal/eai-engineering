"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { problems, key, fresh, restore, type Step } from "@/lib/algebra-sample";

import "./sample-balance.css";

function BalancedEquation({prompt}: {prompt: string}) {
  const parts = /^Solve for x: (\d+)x ([+−]) (\d+) = (\d+)\.$/.exec(prompt);
  if (!parts) return <p className="sample-equation">{prompt}</p>;
  const [, coefficient, sign, offset, total] = parts;
  return <p className="sample-equation sample-balance">
    <span className="sr-only">{prompt}</span>
    <span aria-hidden="true" className="sample-instruction">Solve for <i>x</i></span>
    <span aria-hidden="true" className="sample-balance-row">
      <span>{coefficient}<i>x</i> {sign} {offset}</span>
      <span>=</span>
      <span>{total}</span>
    </span>
  </p>;
}

export default function SampleLesson({children}: {children: ReactNode}) {
  const firstChoice = useRef<HTMLInputElement>(null);
  const feedback = useRef<(HTMLParagraphElement|null)[]>([]);
  const [steps, setSteps] = useState(fresh);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      try {
        const raw = sessionStorage.getItem(key);
        if (raw) setSteps(restore(raw));
      } catch { setNotice("Your previous sample could not be opened. You can start again here."); }
      setReady(true);
    });
    return () => { mounted = false; };
  }, []);
  function save(next: Step[]) {
    setSteps(next);
    try { sessionStorage.setItem(key, JSON.stringify(next)); setNotice(""); }
    catch { setNotice("Browser saving is unavailable. Your answers are visible until you leave."); }
  }
  const completed = steps.every(step => step.checked);
  return <div className="my-6 space-y-4">
    {problems.map((problem,index) => {
      const step = steps[index];
      if (index && !steps[index-1].checked) return null;
      function update(patch: Partial<Step>) { save(steps.map((item,i)=>i === index ? {...item,...patch} : item)); }
      const correct = step.answer === problem.choices[problem.answerIndex];
      return <fieldset key={problem.id} disabled={!ready} className="sample-problem min-w-0 rounded-xl border border-amber-200/40 p-4 sm:p-6">
        <legend className="px-2">
          <span className="sample-track" aria-hidden="true">
            {problems.map((item,i)=><span key={item.id} data-current={index===i}>{i+1}</span>)}
          </span>
          {index ? "Try a fresh problem" : "First attempt"}
        </legend>
        <BalancedEquation prompt={problem.prompt}/>
        <div className="sample-choices sample-tiles">
          {problem.choices.map((choice,choiceIndex)=><label key={choice}>
            <span>{choice}</span>
            <input ref={index===0 && choiceIndex===0 ? firstChoice : undefined} disabled={step.checked} type="radio" name={problem.id} checked={step.answer===choice} onChange={()=>update({answer:choice})}/>
          </label>)}
        </div>
        {!step.checked && <>
          <div className="goal-actions sample-check">
            <button disabled={!step.answer} onClick={()=>{update({checked:true});requestAnimationFrame(()=>feedback.current[index]?.focus());}}>Check my choice</button>
          </div>
          <div className="sample-help">
            <button disabled={step.hint} onClick={()=>update({hint:true})}>Show a hint</button>
            {children}
          </div>
        </>}
        {step.hint && <p className="mt-4"><strong>Hint</strong> · {problem.hints[0]}</p>}
        {step.checked && <p className="mt-4" tabIndex={-1} ref={node=>{feedback.current[index]=node;}} role="status"><strong>{correct ? "Correct" : "Revisit this step"} · {step.hint ? "used a hint" : "answered without a hint"}</strong><br/>{problem.explanation}</p>}
      </fieldset>;
    })}
    {completed && <div className="sample-results"><h2>Your session</h2><p>You answered {steps.filter((s,i)=>s.answer===problems[i].choices[problems[i].answerIndex]&&!s.hint).length} of two questions correctly without a hint.</p><button className="min-h-11 underline underline-offset-4" onClick={()=>{save(fresh());requestAnimationFrame(()=>firstChoice.current?.focus());}}>Restart this sample</button><div className="sample-help">{children}</div></div>}
    <p role="status">{notice}</p>
  </div>;
}
