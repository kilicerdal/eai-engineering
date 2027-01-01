"use client";

import {useState} from "react";
import StageIcon from "@/components/engineering/StageIcon";
import {source} from "@/lib/release-intelligence";

// Ordered left-to-right on the first row and right-to-left on the return.
// Tab order follows the work from the changed file to the release owner.
const stops = ["Java diff", "Rule", "Policy", "JUnit", "CLI", "Review"];
const route = "M15 13H85Q96 13 96 24V26Q96 37 85 37H15";
export default function ArchitectureTrace({stages}:{stages:string[][]}) {
  const [active,setActive]=useState(-1);
  const select=(index:number)=>setActive(active===index?-1:index);
  return <>
    <div className="ri-trace" role="group" aria-label="Trace one rebate change">
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true" fill="none">
        <path d={route} stroke="#507678" strokeWidth=".5"/>
        <path d={route} stroke="#ffcf85" strokeWidth=".65" pathLength="170" strokeDasharray="170"
          strokeDashoffset={170-34*Math.max(0,active)}/>
        <path fill="#ffe2a4" d="M32 11.5L35 13 32 14.5ZM65 11.5L68 13 65 14.5ZM94.5 23L96 27 97.5 23ZM68 35.5L65 37 68 38.5ZM35 35.5L32 37 35 38.5Z"/>
      </svg>
      {stages.map(([name],i)=><button type="button" key={name}
        style={{gridColumn:i<3?i+1:6-i,gridRow:i<3?1:2}} aria-controls={'ri-stage-'+i}
        aria-pressed={active===i} onClick={()=>select(i)}>
        <StageIcon label={i===4?"investigation":name}/>{i+1}. {stops[i]}
      </button>)}
    </div>
    <p role="status">{active<0?'Select a stop to follow the change.':<>
      {stages[active][1]} <a href={source(stages[active][3])}>View {stages[active][0].toLowerCase()} source ↗</a>
    </>}</p>
    <div className="ri-flow">
      {stages.map(([name, example, copy, file], i) => (
        <details key={name} id={'ri-stage-'+i} open={active===i}>
          <summary onClick={event=>{event.preventDefault();select(i);}}>
            <StageIcon label={i===4?"investigation":name}/>
            <span>0{i+1} · {name}<small>{example}</small></span>
          </summary>
          <p>{copy}</p>
          <a href={source(file)}>Inspect the artifact ↗</a>
        </details>
      ))}
    </div>
  </>;
}
