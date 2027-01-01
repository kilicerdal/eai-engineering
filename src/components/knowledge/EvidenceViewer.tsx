'use client';

import {useState, type ReactNode} from 'react';

type Step = {label:string; detail:string; section:string; keyAbove?:ReactNode; annotation?:ReactNode; icon?:ReactNode; illustration:ReactNode};

export default function EvidenceViewer({steps}:{steps:Step[]}) {
  const [selected,setSelected] = useState(0);
  const current = steps[selected];
  return <figure className="kn-figure kn-journey" id="visual-journey">
    <div role="group" aria-label="Follow the evidence">
      {steps.map(({label,icon},i)=><button key={label} type="button" aria-pressed={selected===i}
        onClick={()=>setSelected(i)}>{icon}{i+1}. {label}</button>)}
    </div>
    {current.keyAbove}
    {current.illustration}
    <figcaption>
      <p role="status" aria-atomic="true">{current.detail}{current.annotation}</p>
      <a href={'#'+current.section}>Read the evidence ↓</a><span>Conceptual illustration</span>
    </figcaption>
  </figure>;
}
