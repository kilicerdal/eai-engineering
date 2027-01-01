"use client";

import { useState, useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import { useReleaseReveal } from "./ReleaseSession";
import { rebate } from "@/lib/rebate";

type BenchProps = {
  children: ReactNode;
  coin: ReactNode;
  prices: number[];
  remaining: number;
};

export default function RebateBench({ children, coin, prices, remaining }: BenchProps) {
  const reveal = useReleaseReveal();
  const bench = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = bench.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        section.dataset.lit = "";
        observer.disconnect();
      }
    }, { threshold: .45 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const [lens,inspect] = useState(0);
  const [repaired, setRepaired] = useState(false);
  const [index, setIndex] = useState(() => Math.max(0, prices.indexOf(105)));
  const cents = prices[index];
  const price = "$" + (cents / 100).toFixed(2);
  const paid = rebate(cents, repaired ? 2 : 1);
  const owed = Math.round(cents / 10);
  const last = prices.length - 1;
  // Keep three adjacent checkpoints visible even at the range boundaries.
  const first = Math.max(0, Math.min(index - 1, last - 2));
  const [target, setTarget] = useState("");
  const select = (n:number) => {
    setIndex(Math.min(last, Math.max(0, n)));
    setTarget("");
  };

  // Column-major order. Five rows per column, with a gutter every 20 columns.
  function pick(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.floor((e.clientX - box.left) * 104 / box.width);
    const col = Math.max(0, Math.min(99, x - Math.floor((x + 1) / 21)));
    const row = Math.floor((e.clientY - box.top) * 5 / box.height);
    select(col * 5 + Math.max(0, Math.min(4, row)));
  }

  const keys: Record<string, number> = {
    Home: 0, End: last, PageUp: index + 100, PageDown: index - 100,
    ArrowRight: index + 1, ArrowUp: index + 1, ArrowLeft: index - 1, ArrowDown: index - 1
  };

  return (
    <section onClickCapture={()=>reveal(true)} onKeyDownCapture={e=>{if(e.key.startsWith("Arrow")) reveal(true);}} ref={bench} id="rebate-bench" className="rebate-bench" aria-label="Simulate the rounding repair" data-fixed={repaired}>
      <figure data-lens={lens}>
        <div className="bench-lenses" role="group" aria-label="Examine each lens">
          {['Price','Rounding','Check'].map((name,i)=><button key={name} aria-pressed={lens===i} onClick={()=>inspect(i)}>0{i+1}　{name}</button>)}
        </div>
        <svg viewBox="0 0 600 245" aria-hidden="true" fill="none" strokeWidth=".8">
          {children}
          <g key={String(repaired)} transform="translate(480 120)">
            <g className="bench-penny">
              {coin}
              <text y="12" textAnchor="middle" fill="#421c08" stroke="#f8bf80" strokeWidth="1.6"
                paintOrder="stroke" fontFamily="Georgia,serif" fontSize={paid > 99 ? 31 : 41}>{paid}¢</text>
            </g>
          </g>
          <g transform="translate(76 120)">
            <g key={String(repaired)} className="beam-price">
              <rect x="-65" y="-27" width="130" height="54" rx="5" fill="#06141b" stroke="currentColor"/>
              <text y="11" textAnchor="middle" fill="currentColor" fontSize={cents > 999 ? 32 : 37}>{cents/10}¢</text>
            </g>
          </g>
        </svg>
        <p className="bench-explanation">{[
          `${price} × 10% gives an exact rebate of ${cents/10}¢.`,
          repaired?`Half up takes ${cents/10}¢ to ${paid}¢.`:`Half even takes ${cents/10}¢ down to the even cent, ${paid}¢.`,
          `The promise is ${owed}¢. The customer receives ${paid}¢. ${paid===owed?'The amounts match.':'One cent is missing.'}`
        ][lens]}</p>
        <figcaption>
          <button type="button" aria-label="Previous affected price" disabled={index === 0} onClick={() => select(index - 1)}>−</button>
          <div className="price-grid" tabIndex={0} role="slider" aria-label="Inspect affected price"
            aria-valuemin={1} aria-valuemax={prices.length} aria-valuenow={index+1}
            aria-valuetext={`${price}, price ${index+1} of ${prices.length}, ${paid} cents paid, ${owed} owed`}
            onKeyDown={e => { if(Object.hasOwn(keys,e.key)) {e.preventDefault(); select(keys[e.key]);} }}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              pick(e);
            }}
            onPointerMove={e => {if(e.currentTarget.hasPointerCapture(e.pointerId)) pick(e);}}>
            <svg viewBox="0 0 520 45" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id="price-bank" width="5" height="9" patternUnits="userSpaceOnUse">
                  <rect y="1" width="2.8" height="6" rx="1.4" fill="white"/>
                </pattern>
                <mask id="prices">
                  {Array.from({length: 5}, (_,i) => <rect key={i} x={i*105} width="100" height="45" fill="url(#price-bank)"/>)}
                </mask>
              </defs>
              <g mask="url(#prices)">
                <rect width="520" height="45" fill="#ffc282"/>
                <rect className="repair-wave" width="520" height="45" fill="#99efcf"/>
              </g>
            </svg>
            <i style={{left:(Math.floor(index/5)+Math.floor(index/100)+.3)*100/104+'%',top:(index%5*20+9)+'%'}}/>
          </div>
          <button type="button" aria-label="Next affected price" disabled={index === last} onClick={() => select(index + 1)}>+</button>
          <form className="price-jump" onSubmit={event=>{
            event.preventDefault();
            select(Number(target)-1);
            event.currentTarget.parentElement?.querySelector<HTMLElement>('[role=slider]')?.focus({preventScroll:true});
          }}>
            <label>Go to price <input type="number" inputMode="numeric" required min="1" max={prices.length}
              value={target} placeholder={String(index+1)} onChange={e=>setTarget(e.target.value)}/></label>
            <span>of {prices.length}</span>
            <button type="submit">Go</button>
            <strong>{price}</strong>
          </form>
        </figcaption>
      </figure>
      <div className="bench-reading">
        <h3>The missing <em>cent.</em></h3>
        <div className="price-comparison">
          <div className="slip">
            <div>Rebate receipt <span>{repaired?'Repair':'Candidate'}</span></div>
            <div>{price} × 10% <span>{cents/10}¢</span></div>
            <div>Half up <span className="whole">{owed}¢</span></div>
            <div>Paid <span className="whole">{paid}¢</span></div>
            <div>Difference <span className="whole">{owed-paid}¢</span></div>
          </div>
          <p><strong>{paid}¢</strong> paid on {price} <span>·</span> {owed}¢ owed</p>
          <div className="price-proof">
            <span>Before <b>{rebate(cents,1)}¢</b></span>
            <span>After repair <b>{rebate(cents,2)}¢</b></span>
            <span>Underpaid prices <b>{repaired ? remaining : prices.length}</b></span>
          </div>
          <p role="status">{repaired && remaining === 0 ? `Rounding half cents up fixed all ${prices.length} underpayments in this sample.` :
            `Rounding ties to the nearest even cent paid too little at ${prices.length} prices.`}</p>
        </div>
        <div className="bench-controls">
          <button type="button" onClick={() => setRepaired(!repaired)}>
            {repaired ? "Undo repair" : "Apply repair"}
            <span aria-hidden="true">{repaired ? "↶" : "→"}</span>
          </button>
          <span>Browser simulation</span>
        </div>
      </div>
      <div className="price-field">
       <div>
        <h4>Every cent from $0 to $100</h4>
        <p>{repaired?'After the repair, all 10,001 prices match.':'The 500 missed prices form a pattern, exactly 20¢ apart.'}</p>
        <div className="price-detail" aria-hidden="true">
          {prices.slice(first,first+3).map(value=><span key={value} data-selected={value===cents}>{"$"+(value/100).toFixed(2)}</span>)}
          <i>20¢</i><i>20¢</i>
        </div>
       </div>
       <div className="price-map" role="img" aria-label={`10,001 prices from zero through $100, read left to right. ${repaired?remaining:prices.length} mismatches. Selected price ${price}.`}>
        {[200,100].map(cols=>{
          const height=50000/cols;
          const width=cols*5;
          const x=(cents%cols)*5+2.5, y=Math.floor(cents/cols)*5+2.5;
          // Keep the selected price inside the chart even at the first and last tie.
          const dx=x>width/2?-1:1, dy=y>height/2?-1:1;
          return <svg key={cols} aria-hidden="true" viewBox={`-7 -7 ${width+27} ${height+14}`}>
            <defs>
              <pattern id={`field-cent-${cols}`} patternUnits="userSpaceOnUse" width="5" height="5"><circle cx="2.5" cy="2.5" r="1.45" fill="#72c2ad"/></pattern>
              <pattern id={`field-miss-${cols}`} patternUnits="userSpaceOnUse" width="100" height="5"><path d="M27.5 0L30 2.5 27.5 5 25 2.5Z" fill="#ffbd65"/></pattern>
            </defs>
            <path d={[0,1,2,3,4,5].map(i=>'M0 '+height*i/5+'h'+width).join('')} stroke="#c9e8e2" opacity=".46"/>
            <rect fill={`url(#field-cent-${cols})`} width={width} height={height}/>
            <circle cx={width+10} cy={height-2.5} r="2" fill="#72c2ad"/>
            <rect className="mismatches" fill={`url(#field-miss-${cols})`} width={width} height={height}/>
            <g transform={`translate(${x} ${y})`} stroke="#ffefd1" strokeWidth="2.5" fill="none">
              <circle r="8"/>
              {cols===100&&<>
                <path transform={`scale(${dx} ${dy})`} d="M-20 0h15M5 0h15M0-20v15M0 5v15M6 6l37 36"/>
                <g transform={`translate(${dx*107} ${dy*42})`}>
                  <rect x="-65" y="-23" width="130" height="46" rx="3" fill="#05181d"/>
                  <text y="10" textAnchor="middle" fill="#ffefd1" stroke="none" fontSize="30" fontFamily="monospace">{price}</text>
                </g>
              </>}
            </g>
          </svg>
        })}
        <div aria-hidden="true" className="price-axis">{[0,20,40,60,80,100].map(n=><span key={n}>{"$"+n}</span>)}</div>
       </div>
       <small><span>● Match</span>　{!repaired&&<>◆ Underpaid　</>}<span>◎ {price}</span></small>
      </div>
    </section>
  );
}
