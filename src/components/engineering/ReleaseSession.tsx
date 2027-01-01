"use client";

import {createContext, useContext, useState, type ReactNode} from "react";
import Link from "next/link";
import {releasePath} from "@/lib/release-intelligence";

// Reveal only within this case. No decision is sent to the server or saved in storage.
const Reveal = createContext<[boolean, (visible:boolean)=>void]>([false,()=>{}]);

export function ReleaseSession({children}:{children:ReactNode}) {
  const state = useState(false);
  return <Reveal.Provider value={state}>{children}</Reveal.Provider>;
}

export const useReleaseReveal = () => useContext(Reveal)[1];

const setup = [
  ["2", "Tests passed", "decision"],
  ["$1.05", "Untested price", "decision"],
  ["10%", "Rebate", "decision"],
];

const metrics = [
  ["10,001", "Prices tested", "penny"],
  ["500", "Mismatches", "sweep"],
  ["0", "Left after fix", "evidence"],
];

export function RebateStudy({ cover = false }: { cover?: boolean }) {
  const [visible,reveal]=useContext(Reveal);
  return (
    <nav className={cover ? "edition-stats ri-study" : "sweep ri-study"} aria-label="Synthetic rebate results">
      <span className="edition-label">Synthetic rebate study<br/>
        <button type="button" aria-pressed={visible} onClick={()=>reveal(!visible)}>
          {visible?"Review the inputs":"See results now"}
        </button>
      </span>
      {(visible?metrics:setup).map(([value, label, id]) => {
        const reading = <><strong>{value}</strong>{label}</>;
        return cover
          ? <a key={label} href={"#" + id}>{reading}</a>
          : <Link key={label} href={releasePath + "#" + id}>{reading}</Link>;
      })}
    </nav>
  );
}

const verdicts = [
  ["Ship it", "The customer loses a penny. The same error affects 500 of 10,001 prices."],
  ["Hold for review", "A test for 11¢ catches the error. The fix clears all 500 mismatches."],
];


export function Verdicts() {
  const reveal=useReleaseReveal();
  return <div className="release-call">
    {verdicts.map(([choice,explanation])=>(
      <details name="verdict" key={choice} onToggle={e=>{if(e.currentTarget.open) reveal(true);}}>
        <summary>{choice}</summary>
        <p><strong>10¢ paid　/　11¢ owed</strong>{explanation}</p>
      </details>
    ))}
    <p className="proof-note"><strong>Two tests passed</strong>
      They checked <span className="checked-prices">$1.04 and $1.06<svg viewBox="0 0 136 13" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 5Q15 0 36 4C58 9 84 3 109 3T134 6M5 7Q29 3 48 6" />
      </svg></span>. Would you ship this change?</p>
  </div>;
}

// Three adjacent prices on the foundry scale. The tick shows the status of each original test.
export function PriceRule(){
 const [price,setPrice]=useState(105);
 return <div className="brass-scale" role="group" aria-label="Inspect three consecutive prices">
   <output data-gap={price===105} aria-live="polite">{price===105?'Missing test':'Passing test'}</output>
   <span hidden id="foundry-missing">The original tests skipped this price.</span>
   <span hidden id="foundry-passed">The original test passed at this price.</span>
   <div>{[104,105,106].map(n=><button key={n} aria-pressed={n===price}
     aria-describedby={n===105?"foundry-missing":"foundry-passed"}
     onClick={()=>setPrice(n)} type="button">${(n/100).toFixed(2)}</button>)}</div>
 </div>;
}
