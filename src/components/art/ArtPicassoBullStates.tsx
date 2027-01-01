'use client';
import {useState} from 'react';
type State={state:number;year:string;accession:string;url:string;question:string};
export default function ArtPicassoBullStates({states}:{states:State[]}){
 const [index,setIndex]=useState(0),state=states[index];
 return <section className="art-picasso-states" id="bull-states" aria-labelledby="bull-states-title"><p className="art-kicker">A GUIDE TO THE ELEVEN MUSEUM IMAGES</p><h2 id="bull-states-title">Follow the changes.</h2><p>Choose a state, open its museum image, then return here to compare the next. These are eleven impressions in Washington’s collection; the images stay with the museum.</p><label htmlFor="bull-state">Choose a Bull state</label><select id="bull-state" value={index} onChange={e=>setIndex(Number(e.target.value))}>{states.map((s,i)=><option key={s.state} value={i}>State {s.state} of 11 · {s.year}</option>)}</select>
 <div className="art-print-ticks" aria-hidden="true">{states.map((s,i)=>
   <span key={s.state} data-active={index===i}>{s.state}</span>
 )}</div>
 <div className="art-picasso-state-account" aria-live="polite" aria-atomic="true"><h3>State {state.state} of {states.length} <span>{state.year}</span></h3><p>{state.question}</p><p className="art-small">National Gallery of Art · {state.accession}</p></div><a className="art-primary" href={state.url} target="_blank" rel="noreferrer">View state {state.state} at the museum ↗</a><div className="art-picasso-state-controls"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>← Previous state</button><button type="button" disabled={index===states.length-1} onClick={()=>setIndex(i=>i+1)}>Next state →</button></div><p className="art-small">The year labels follow the NGA records. The complete sequence spans 5 December 1945–17 January 1946. Looking questions are editorial prompts, not the artist’s explanations.</p></section>;
}
