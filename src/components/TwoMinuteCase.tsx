'use client';
import {useEffect,useState,useRef,type ReactNode} from 'react';
import {SHORT_CASE_KEY,shortCases,restoreShortProgress,boundaryResult,type ShortCaseId} from '@/lib/short-experiences';
import Link from 'next/link';
import captured from '../../public/evidence/order-once.json';
import {summarizeOrderOnce,type OrderOnceCapture} from '@/lib/engineering-story';
import SourceReceipt from './SourceReceipt';
import ShortCaseBackup from './ShortCaseBackup';
import './short-sequence.css';

function ModeMark({mode}: {mode:ShortCaseId}) {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    {mode==='retry' ? <>
      <rect x="3" y="6" width="26" height="20" rx="3"/>
      <circle cx="11" cy="16" r="4" fill="currentColor"/>
      <path d="M18 13H25M18 19H23"/>
    </> : mode==='cloud' ? <>
      <path d="M16 25V15L7 9M16 15L25 9"/>
      <circle cx="16" cy="26" r="3" fill="currentColor"/>
      <circle cx="6" cy="7" r="3"/><circle cx="26" cy="7" r="3"/>
    </> : <>
      <path d="M3 8H29M3 16H29M3 24H29"/>
      <path fill="currentColor" d="M8 5H13V11H8ZM20 13H25V19H20ZM11 21H16V27H11Z"/>
    </>}
  </svg>;
}

const stages = ['Predict', 'Inspect', 'Understand'] as const;
const result=summarizeOrderOnce(captured as OrderOnceCapture);
export default function TwoMinuteCase({children}: {children:ReactNode}){
 const [caseId,setCaseId]=useState<ShortCaseId>('retry'),[probe,setProbe]=useState(100),[ready,setReady]=useState(false),[saveStatus,setSaveStatus]=useState(''),[resume,setResume]=useState<ReturnType<typeof restoreShortProgress>>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const [step,setStep]=useState(0),[prediction,setPrediction]=useState(''),[fault,setFault]=useState(false);
 function localStorageSafe(){try{return localStorage.getItem(SHORT_CASE_KEY);}catch{return null;}}
 useEffect(()=>{queueMicrotask(()=>{const saved=restoreShortProgress(localStorageSafe());setResume(saved&&saved.step<2?saved:null);setReady(true);});},[]);
 function save(nextStep:number){setStep(nextStep);try{localStorage.setItem(SHORT_CASE_KEY,JSON.stringify({version:1,caseId,step:nextStep,prediction,fault,probe,updatedAt:Date.now()}));setSaveStatus('Progress saved in this browser and device.');}catch{setSaveStatus('Progress could not be saved. You can keep exploring here.');}queueMicrotask(()=>heading.current?.focus());}
 function choose(id:ShortCaseId){setCaseId(id);setStep(0);setPrediction('');setFault(false);setProbe(100);setSaveStatus('');}
 const steps=fault?result.faulty:result.control,last=steps.at(-1)!;
 return <><Link href="/">← eAI home</Link><p className="signature-kicker">ONE CASE · THREE SMALL STEPS</p><h1 ref={heading} tabIndex={-1}>{shortCases.find(c=>c.id===caseId)!.title}</h1><p>About two minutes, at your pace. Predict the outcome, inspect the result and understand what changed. The exercise uses no AI or live services.</p>
 {resume&&<aside className="short-resume"><p>Your unfinished thread is here.</p><button disabled={!ready} onClick={()=>{setCaseId(resume.caseId);setStep(resume.step);setPrediction(resume.prediction);setFault(resume.fault);setProbe(resume.probe);setResume(null);}}>Continue your case →</button><button onClick={()=>{try{localStorage.removeItem(SHORT_CASE_KEY);setResume(null);}catch{setSaveStatus('Could not clear saved progress.');}}}>Forget saved progress</button></aside>}
 <nav className="short-doors" aria-label="Choose a short experience">{shortCases.map(c=><button key={c.id} aria-pressed={caseId===c.id} onClick={()=>choose(c.id)}><ModeMark mode={c.id}/><strong>{c.door}</strong><small>{c.kind}</small></button>)}</nav><p className="short-kind">{shortCases.find(c=>c.id===caseId)!.invitation}</p><div className="short-track" role="status">
   <span className="sr-only">Step {step+1} of {stages.length} · {stages[step]}</span>
   {stages.map((label,i)=><span key={label} aria-hidden="true" aria-current={step===i?'step':undefined}>{label}</span>)}
 </div>
 {caseId==='retry'&&step===0&&<section aria-label="Make a prediction">
   <h2>1. Separate the reply from the effect.</h2>
   <div className="short-prediction">
     <div>
       <p>The server stored an order, but its response did not reach the client. The client retries the same intended operation.</p>
       <fieldset>
         <legend>Under the protected contract, what should happen?</legend>
         {[['original','Return the original order'],['second','Create another order'],['unknown','I’m unsure; show me the evidence']].map(([value,label])=>
           <label key={value} className={value==='unknown'?'short-unsure':undefined}>
             <input type="radio" name="prediction" checked={prediction===value} onChange={()=>setPrediction(value)}/>{label}
           </label>)}
       </fieldset>
       <button className="signature-primary" disabled={!prediction} onClick={()=>save(1)}>Inspect the recorded result →</button>
     </div>
     {children}
   </div>
 </section>}
 {caseId==='retry'&&step===1&&<section aria-label="Inspect captured outcomes"><h2>2. Compare the durable outcome.</h2><div role="group" aria-label="Recorded implementation"><button aria-pressed={!fault} onClick={()=>setFault(false)}>Healthy control</button><button aria-pressed={fault} onClick={()=>setFault(true)}>Injected defect</button></div><div aria-live="polite"><h3>{last.actual.sameOrder?'The original order was returned.':'A second order was created.'}</h3><dl><dt>Repeated response status</dt><dd>{last.actual.status}</dd><dt>Same order identity</dt><dd>{last.actual.sameOrder?'Yes':'No'}</dd><dt>Retry assertion</dt><dd>{last.passed?'Passed':'Failed as expected'}</dd></dl></div><Flow nodes={['Client retries','Operation identity checked',last.actual.sameOrder?'Original order returned':'Duplicate order stored']}/><p>A successful response alone cannot establish that only one order exists. The stored effect and operation identity matter.</p><SourceReceipt supports="The captured control and deliberately faulty retry outcomes shown here." href="/evidence/order-once.json" label="Original captured record" limit="Historical local execution using synthetic data. It does not prove every concurrent request or crash is safe."/><button onClick={()=>save(0)}>← Revisit my prediction</button><button className="signature-primary" onClick={()=>save(2)}>Keep the distinction →</button></section>}
 {caseId==='retry'&&step===2&&<section aria-label="A useful takeaway"><h2>3. Carry one distinction forward.</h2><p>A timeout tells you a reply was missing; it does not establish whether the operation committed. Inspect the effect before choosing a retry strategy.</p><p>{prediction==='second'?'The recorded control challenges the idea that another request needs another order.':prediction==='original'?'Your prediction matches the protected case shown here; it is not evidence of general mastery.':'The comparison gives you a concrete starting point for reasoning about retries.'}</p><Link className="signature-primary" href="/engineering/order-once">Follow the complete case →</Link><p>You can stop here. This introduction creates no score or notebook entry.</p><button onClick={()=>save(1)}>← Inspect again</button></section>}

 {caseId!=='retry'&&<section aria-label="Explore the model">
 <h2>{step===0?'1. Make a prediction.':step===1?'2. Change one thing.':'3. Carry one idea forward.'}</h2>
 {step===0&&<><p>{caseId==='cloud'?'A public image is requested again. It is already cached at the edge, still fresh, and eligible to be served from that cache. Which route avoids fetching it from the origin again?':'A discount applies to totals of 100 or more. A developer accidentally wrote “greater than 100.” Which single test input reveals the difference?'}</p><fieldset><legend>What would you choose?</legend>{(caseId==='cloud'?[['edge','Use the fresh edge copy'],['origin','Fetch from the origin again']]:[['99','99'],['100','100'],['101','101']]).map(([id,label])=><label key={id}><input type="radio" name="model-prediction" checked={prediction===id} onChange={()=>setPrediction(id)}/>{label}</label>)}</fieldset><button className="signature-primary" disabled={!prediction||!ready} onClick={()=>save(1)}>Try the model →</button></>}
 {step===1&&<>{caseId==='cloud'?<><div role="group" aria-label="Delivery route"><button aria-pressed={!fault} onClick={()=>setFault(false)}>Fresh edge hit</button><button aria-pressed={fault} onClick={()=>setFault(true)}>Origin fetch</button></div><Flow nodes={fault?['Visitor','Edge requests origin','Origin supplies image']:['Visitor','Fresh edge copy','Image delivered']}/><p role="status">{fault?'Origin fetches for this modeled request: 1.':'Origin fetches for this modeled request: 0.'}</p><p>This illustrates a request path, not measured speed or cost. A stale or missing copy can need an origin fetch; private content requires appropriate access controls.</p><SourceReceipt supports="CloudFront can serve cached content at the edge, or retrieve it from an origin when needed." href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html" label="AWS CloudFront documentation" limit="Our two-route illustration omits cache configuration, invalidation, authorization and real network latency."/></>:<><div role="group" aria-label="Test input">{[99,100,101].map(n=><button key={n} aria-pressed={probe===n} onClick={()=>setProbe(n)}>Try {n}</button>)}</div><Flow nodes={['Total '+probe,'Compare with 100',boundaryResult(probe,true)===boundaryResult(probe,false)?'Both agree':'Mismatch exposed']}/><dl aria-live="polite"><dt>Requirement: total ≥ 100</dt><dd>{boundaryResult(probe,false)?'Discount applies':'No discount'}</dd><dt>Defect: total &gt; 100</dt><dd>{boundaryResult(probe,true)?'Discount applies':'No discount'}</dd></dl><p>An input of 100 exposes this defect. Passing 99 and 101 alone would miss it. This tiny model is authored here, not an official exam question.</p><SourceReceipt supports="Boundary value analysis is a black-box test technique covered by the Foundation syllabus." href="https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/" label="ISTQB Foundation Level syllabus and materials" limit="This simplified numeric example does not cover every boundary or establish complete test coverage."/></>}<button onClick={()=>save(0)}>← Revisit my prediction</button><button className="signature-primary" onClick={()=>save(2)}>Keep the takeaway →</button></>}
 {step===2&&<><p>{caseId==='cloud'?'A cache is a choice about where a response can come from. Check freshness and access requirements before relying on it.':'Test the boundary itself, not only values comfortably on either side.'}</p><p>{caseId==='cloud'?(prediction==='edge'?'Your choice avoided an origin fetch in this model.':'Compare both routes again to see which one needs the origin.'):(prediction==='100'?'Your chosen input exposes the comparison defect.':'Your prediction shows why the exact boundary deserves its own check.')}</p><Link className="signature-primary" href={caseId==='cloud'?'/study/certifications/cloud-practitioner':'/study/certifications/istqb-foundation'}>{caseId==='cloud'?'Explore the AWS learning path →':'Explore the testing learning path →'}</Link><button onClick={()=>save(1)}>← Try another comparison</button></>}
 </section>}
 <ShortCaseBackup/><p role="status" className="short-saving">{saveStatus||'Your place saves when you move between steps. Browser saving stays on this device.'}</p>
 <details><summary>Another small experience</summary><p>A small collection, not a queue you need to finish. Choose a different idea whenever you like.</p>{[shortCases[(shortCases.findIndex(c=>c.id===caseId)+1)%shortCases.length]].map(c=><button key={c.id} onClick={()=>choose(c.id)}>Next idea: {c.door.toLowerCase()} →</button>)}</details>
 </>;
}

function Flow({nodes}:{nodes:string[]}){return <ol className="short-flow" aria-label="Request or decision flow">{nodes.map((node,i)=><li key={node}><span>{i+1}</span>{node}</li>)}</ol>;}
