'use client';
import CarryToTutor from './CarryToTutor';
import NextConnection from './NextConnection';
import {useWritingStatus} from './WritingStatus';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import StudyNavigation from './StudyNavigation';
import LearningActivities from './LearningActivities';
import LearningPathTools from './LearningPathTools';
import './journey-extract.css';
import {journeys,type JourneyId} from '@/lib/learning-paths';
import {useLearningPaths,downloadLearning} from './useLearningPaths';
type Discovery={id:string;title:string;text:string;source:string;url:string};
function SchematicWheel({cx, phase}: {cx: number; phase: number}) {
  return <g transform={`translate(${cx} 55) rotate(${phase})`}>
    <circle r="48" strokeDasharray="1 3" opacity=".48"/>
    <circle r="38"/>
    <circle r="11"/>
    <circle r="4"/>
    {Array.from({length:24}, (_, i) => <g key={i} transform={`rotate(${i * 15})`}>
      <path d="M-5.85 -44.12 L-3.6 -44.5 L-2 -51.5 H2 L3.6 -44.5 L5.85 -44.12"/>
      {i % 4 === 0 && <path d="M-2 -11 L-3 -38 M2 -11 L3 -38"/>}
    </g>)}
  </g>;
}

function JourneyExtract({fact, ready, onTry}: {fact: Discovery; ready: boolean; onTry: () => void}) {
  return <>
    <article className="path-discovery journey-extract">
      <div>
        <h3>{fact.title}</h3>
        <p>{fact.text}</p>
        <Link href={'/study/curiosity?fact='+fact.id}>Open the full discovery →</Link>
      </div>
      {fact.id==='antikythera-gears' && <figure>
        <svg viewBox="0 0 170 110" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden="true">
          <path d="M0 55H170M37 0V110M133 0V110" strokeDasharray="5 3" opacity=".35"/>
          <SchematicWheel cx={37} phase={0}/>
          <SchematicWheel cx={133} phase={7.5}/>
        </svg>
        <figcaption>Interlocking gears · schematic</figcaption>
      </figure>}
    </article>
    <div className="journey-source">
      <a href={fact.url} target="_blank" rel="noreferrer">Source · {fact.source} ↗</a>
      <button disabled={!ready} onClick={onTry}>I’m ready to try →</button>
    </div>
  </>;
}

export default function LearningJourneys({discoveries}:{discoveries:Discovery[]}){const store=useLearningPaths(),{data,ready,error,update}=store;const [selected,setSelected]=useState<JourneyId>(journeys[0].id),[stretch,setStretch]=useState(false),[drafts,setDrafts]=useState<Record<string,string>>({});const restored=useRef(false);useEffect(()=>{if(!ready||restored.current)return;restored.current=true;const latest=Object.entries(data.progress).sort((a,b)=>(b[1]?.updatedAt||0)-(a[1]?.updatedAt||0))[0];if(latest)queueMicrotask(()=>setSelected(latest[0] as JourneyId));},[ready,data.progress]);const j=journeys.find(x=>x.id===selected)!,fact=discoveries.find(f=>f.id===j.fact)!,p=data.progress[j.id],stage=p?.stage??0,quiet=data.preferences.quiet,reflection=drafts[j.id]??p?.reflection??'';useWritingStatus(Object.entries(drafts).some(([key,value])=>value!==(data.progress[key as JourneyId]?.reflection||'')),error);function go(s:0|1|2){update(d=>({...d,progress:{...d.progress,[j.id]:{stage:s,reflection,updatedAt:Date.now()}}}));setStretch(false);}return <main className={`your-space path-page ${quiet?'path-quiet':''}`}><div hidden={quiet}><StudyNavigation/></div><div className="space-wrap"><div className="path-topline"><Link href="/your-space">← Your space</Link><button aria-pressed={quiet} disabled={!ready} onClick={()=>update(d=>({...d,preferences:{...d.preferences,quiet:!quiet}}))}>{quiet?'Leave quiet session':'Quiet session'}</button></div><header><small>WONDER → TRY → UNDERSTAND</small><h1>Follow an idea a little further.</h1><p>Start with a discovery, try an experiment and record what surprised you.</p></header><div hidden={quiet}><p><Link href="/study/journeys/practice">Try one small idea · optional workshop →</Link></p><div className="path-choices"><label>Choose a journey<select value={selected} onChange={e=>{setSelected(e.target.value as JourneyId);setStretch(false);}}>{journeys.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label><label>How much time feels right?<select disabled={!ready} value={data.preferences.minutes} onChange={e=>update(d=>({...d,preferences:{...d.preferences,minutes:Number(e.target.value) as 2|10|30}}))}><option value={2}>Two minutes · one small observation</option><option value={10}>Ten minutes · try one change</option><option value={30}>A deeper session · follow the sources</option></select></label><label>How would you like to begin?<select disabled={!ready} value={data.preferences.entry} onChange={e=>update(d=>({...d,preferences:{...d.preferences,entry:e.target.value as 'story'|'experiment'|'problem'}}))}><option value="story">A story</option><option value="experiment">An experiment</option><option value="problem">A practical question</option></select></label></div><p>You can pause or change direction at any time.</p></div><section className="path-active" aria-label="Current journey step"><nav className="path-steps" aria-label="Journey steps">{['Wonder','Try','Understand'].map((s,i)=><button key={s} aria-current={stage===i?'step':undefined} disabled={!ready} onClick={()=>go(i as 0|1|2)}>{i+1}. {s}</button>)}</nav><small>{j.title} · Step {stage+1} of 3</small>{stage===0&&<><h2>{data.preferences.entry==='problem'?j.problem:data.preferences.entry==='experiment'?'Begin with something you can change.':fact.title}</h2>{data.preferences.entry==='experiment'?<p>Open the experiment and notice one control. Then return to the discovery below to compare what it does and does not establish.</p>:data.preferences.entry==='problem'?<p>Keep this question in mind as you read the discovery and try the model.</p>:<p>{j.invitation}</p>}{data.preferences.entry==='experiment'&&<Link href={j.experience} target="_blank" rel="noreferrer">Open the experiment in another tab ↗</Link>}<JourneyExtract fact={fact} ready={ready} onTry={()=>go(1)}/></>}{stage===1&&<><h2>{stretch?'An optional stretch':data.preferences.minutes===2?'Try one small observation.':'Change one thing. See what follows.'}</h2><p>{stretch?j.stretch:j.question}</p><Link className="path-primary" href={j.experience} target="_blank" rel="noreferrer">Open the interactive experiment ↗</Link><p>The experiment opens separately so this journey stays here. Returning does not mark the experiment completed or prove understanding.</p><details><summary>What this leaves out</summary><p>{j.limit}</p></details><button onClick={()=>setStretch(!stretch)}>{stretch?'Return to the simpler question':'I’d like a stretch question'}</button><button disabled={!ready} onClick={()=>go(2)}>I’m ready to reflect →</button></>}{stage===2&&<><h2>What do you understand differently?</h2><p>Explain one thing you observed, one possible explanation, and one thing that remains uncertain.</p><label>My reflection<textarea disabled={!ready} maxLength={3000} rows={6} value={reflection} onChange={e=>{const value=e.target.value;setDrafts({...drafts,[j.id]:value});update(d=>({...d,progress:{...d.progress,[j.id]:{stage:2,reflection:value,updatedAt:Date.now()}}}));}}/></label><p>{error?'This writing is still visible here. Export it before leaving.':'Your journey reflection saves in this browser as you write.'}</p><button disabled={!reflection.trim()} onClick={()=>downloadLearning(reflection,'eai-journey-reflection.txt')}>Download my reflection</button><LearningActivities room={'Journey · '+j.title} initial="ending" context={`${j.question}\nModel limits: ${j.limit}\nMy reflection: ${reflection}`}/><CarryToTutor title={j.title} parts={[{id:"question",label:"The journey question",text:j.question},{id:"reflection",label:"My journey reflection",text:reflection}]}/>{reflection.trim()&&<NextConnection/>}<p>There is no completion score. Revisit a step or leave with one useful question.</p></>}{error&&<p role="alert">{error}</p>}<div className="path-navigation"><button disabled={!ready||stage===0} onClick={()=>go((stage-1) as 0|1|2)}>← Previous step</button><Link href="/your-space">Save your place and return later →</Link></div></section><div hidden={quiet}><LearningPathTools store={store}/></div>{quiet&&<p className="path-quiet-note">One workspace at a time. Saving and the exit remain available above.</p>}</div></main>;}
