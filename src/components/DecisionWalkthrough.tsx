'use client';

import {useId, useRef, useState} from 'react';
import Link from 'next/link';
import {walkthrough} from '@/lib/decision-walkthrough';

const events = ['Message delivered', 'Effect recorded', 'Worker crashes', 'Message redelivered'];

function EventMark({index}: {index: number}) {
  return <svg className="event-mark" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {index === 1 ? <>
      <rect x="11" y="9" width="18" height="22" rx="2"/>
      <path d="M15 14h10m-10 4h6m-5 6 3 3 6-6"/>
    </> : index === 2 ? <path d="M23 6 10 23h9l-2 11 13-18h-9z"/> : <>
      <rect x="8" y="13" width="24" height="16" rx="2"/>
      <path d="m9 14 11 8 11-8"/>
      <path d="m20 19 3 3-3 3-3-3z" fill="currentColor"/>
      {index === 3 && <path d="M29 10c-2-4-8-5-15-3m3-4-4 4 5 3"/>}
    </>}
  </svg>;
}

function DeliverySequence({step}: {step: number}) {
  return <figure className="decision-map delivery-sequence">
    <figcaption>Fictional event sequence
      <span className="event-key" aria-hidden="true"><span>Worker</span><span>Stored effect</span></span>
    </figcaption>
    <ol role="list">
      {events.map((event,index) => <li key={event} data-highlight={index === step+1}>
        <EventMark index={index}/>
        <span>{event}</span>
      </li>)}
    </ol>
    <span className="sr-only">The worker stops at the crash. The stored effect remains when the same message returns.</span>
  </figure>;
}

function AcceptanceRange({step}: {step: number}) {
  return <figure className="decision-map age-boundary">
    <figcaption>Required acceptance range · integer ages
      <span className="sr-only">Ages 18 through 65 inclusive. The axis omits ages 19 through 64.</span>
    </figcaption>
    <div className="boundary-axis">
      <span aria-hidden="true" className="interval-bracket">Inclusive</span>
      <ol role="list">
        {[17,18,65,66].map((age,i) => {
          const accepted = age >= 18 && age <= 65;
          return <li key={age} data-accepted={accepted} data-highlight={step === 0 ? i<2 : step === 2 ? i>1 : i===1}>
            <strong>{age}</strong> {accepted ? 'accept' : 'reject'}
          </li>;
        })}
      </ol>
    </div>
  </figure>;
}

export default function DecisionWalkthrough({id}: {id:string}) {
  const heading = useRef<HTMLParagraphElement>(null);
  const uid = useId();
  const lab = walkthrough(id);
  const [step,setStep] = useState(0);
  const [answers,setAnswers] = useState<Record<number,number>>({});
  const [revealed,setRevealed] = useState<Record<number,boolean>>({});

  function go(next:number) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:'start',behavior:'instant'});
    });
  }

  if (!lab) return null;
  const current = lab.steps[step];
  const choice = answers[step];
  const checked = !!revealed[step];
  const done = checked && step === lab.steps.length-1;

  return <section className="decision-walkthrough" aria-labelledby={uid}>
    <small>THREE DECISIONS · YOUR OWN PACE</small>
    <h2 id={uid}>{lab.title}</h2>
    <p>Authored learning model. No cloud account, AI request or exam score. Choices stay in this panel until you leave.</p>
    <p ref={heading} tabIndex={-1}>Step {step+1} of {lab.steps.length} · {current.title}</p>
    {id === 'aws' ? <DeliverySequence step={step}/> : <AcceptanceRange step={step}/>}
    <p>{current.context}</p>
    <fieldset disabled={checked}>
      <legend>{current.question}</legend>
      {current.choices.map((c,i) => <label key={c.text}>
        <input type="radio" name={uid+'decision'+step} checked={choice===i} onChange={()=>setAnswers({...answers,[step]:i})}/>
        {c.text}
      </label>)}
    </fieldset>
    {!checked ? <button disabled={choice===undefined} onClick={()=>setRevealed({...revealed,[step]:true})}>See the consequence</button> :
      <div role="status">
        <h3>{current.choices[choice].fits?'This fits the stated requirement.':'Notice the gap.'}</h3>
        <p>{current.choices[choice].effect}</p>
        <p><strong>Keep one rule:</strong> {current.rule}</p>
        <button onClick={()=>setRevealed({...revealed,[step]:false})}>Reconsider this choice</button>
        {!done && <button onClick={()=>go(step+1)}>Next decision →</button>}
      </div>}
    {step>0 && <button onClick={()=>go(step-1)}>Previous decision</button>}
    {done && <aside>
      <h3>One useful visit is enough.</h3>
      <p>You inspected {lab.steps.length} authored decisions. This is practice with these scenarios, not a measure of mastery.</p>
      <Link href={id==='aws'?'/engineering/practice/aws-recovery':'/engineering/practice/boundary'}>Keep a takeaway in the existing case notebook →</Link>
      <p>Nothing is copied automatically. Keep the idea in your own words.</p>
    </aside>}
    <p><a href={lab.source} target="_blank" rel="noreferrer">{lab.sourceLabel} ↗</a></p>
    <button onClick={()=>{go(0);setAnswers({});setRevealed({});}}>Reset only this walkthrough</button>
  </section>;
}
