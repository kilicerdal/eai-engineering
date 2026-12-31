"use client";

import { useState, useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import { rebate } from "@/lib/rebate";

type BenchProps = {
  children: ReactNode;
  coin: ReactNode;
  prices: number[];
  remaining: number;
};

export default function RebateBench({ children, coin, prices, remaining }: BenchProps) {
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

  const [repaired, setRepaired] = useState(false);
  const [index, setIndex] = useState(() => Math.max(0, prices.indexOf(105)));
  const cents = prices[index];
  const price = "$" + (cents / 100).toFixed(2);
  const paid = rebate(cents, repaired ? 2 : 1);
  const owed = Math.round(cents / 10);
  const last = prices.length - 1;
  const select = (n:number) => setIndex(Math.min(last, Math.max(0, n)));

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
    <section ref={bench} id="rebate-bench" className="rebate-bench" aria-label="Simulate the rounding repair" data-fixed={repaired}>
      <figure>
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
        <figcaption>
          <button type="button" aria-label="Previous affected price" disabled={index === 0} onClick={() => select(index - 1)}>−</button>
          <div className="price-grid" tabIndex={0} role="slider" aria-label="Inspect affected price"
            aria-valuemin={1} aria-valuemax={prices.length} aria-valuenow={index+1}
            aria-valuetext={`${price}, price ${index+1} of ${prices.length}`}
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
          <span>Drag to inspect · {index+1} of {prices.length} prices</span>
        </figcaption>
      </figure>
      <div className="bench-reading">
        <h3>The missing <em>cent.</em></h3>
        <div role="status" aria-atomic="true">
          <p><strong>{paid}¢</strong> paid on {price} <span>·</span> {owed}¢ owed</p>
          <p>{repaired && remaining === 0 ? `Rounding half cents up fixed all ${prices.length} underpayments in this sample.` :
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
    </section>
  );
}
