"use client";

import {useState} from "react";
import StageIcon from "@/components/engineering/StageIcon";
import {source} from "@/lib/release-intelligence";

// Ordered left-to-right on the first row and right-to-left on the return.
// Tab order follows the work from the changed file to the release owner.
const stops = ["Java diff", "Rule", "Policy", "JUnit", "CLI", "Review"];
// The last 10% is reserved for the turn into the return row.
const route = "M15 13H90Q98 13 98 21V29Q98 37 90 37H15";
export default function ArchitectureTrace({stages}:{stages:string[][]}) {
  const [active,setActive]=useState(-1);
  const select=(index:number)=>setActive(active===index?-1:index);
  return <>
    <div className="ri-trace" role="group" aria-label="Trace one rebate change">
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true" fill="none">
        <path d={route} stroke="#507678" strokeWidth=".5"/>
        <path d={route} stroke="#ffcf85" strokeWidth=".65" pathLength="170" strokeDasharray="170"
          strokeDashoffset={170-34*Math.max(0,active)}/>
        <path fill="#ffe2a4" d="M28.8 11.6L31.6 13 28.8 14.4ZM58.8 11.6L61.6 13 58.8 14.4ZM92.3 35.5L89 37 92.3 38.5ZM61.2 35.6L58.4 37 61.2 38.4ZM31.2 35.6L28.4 37 31.2 38.4Z"/>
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
