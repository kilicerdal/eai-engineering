'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type Comparison = [boolean, (fault: boolean) => void];
const Context = createContext<Comparison | null>(null);

export function ReplayProvider({children}: {children: ReactNode}) {
  const selection = useState(false);
  return <Context.Provider value={selection}>{children}</Context.Provider>;
}

export function ArcSwitch() {
  const [fault, select] = useContext(Context)!;
  return <button type="button" className="arc-switch" aria-controls="recorded-replay" onClick={() => select(!fault)}>
    {fault ? 'Different order · Show control' : 'Original order · Show defect'} <span aria-hidden="true">↻</span>
  </button>;
}

type DialProps = {
  children: ReactNode;
  scenarios: { status: number; sameOrder?: boolean; }[];
};

export default function ReplayDial({children, scenarios}: DialProps) {
  // The Engineering Studio also presents this comparison without the artwork.
  const standalone = useState(false);
  const [fault, select] = useContext(Context) ?? standalone;
  const retry = scenarios[Number(fault)];

  return <div className="main-replay-panel" data-result={fault ? "fault" : "healthy"}>
    <p className="retry-guide">Choose a saved checkout run.</p>
    <div className="main-segments" role="group" aria-label="Recorded checkout scenario">
      <button aria-pressed={!fault} onClick={() => select(false)}>Healthy control</button>
      <button aria-pressed={fault} onClick={() => select(true)}>Injected defect</button>
    </div>
    <label className="retry-compare">
      <span>Slide to compare</span>
      <input type="range" min="0" max="1" step="1" value={Number(fault)}
        aria-valuetext={fault ? "Injected defect" : "Healthy control"}
        onChange={e => select(e.currentTarget.valueAsNumber === 1)}/>
    </label>
    <div className="retry-paths" aria-hidden="true">
      <span>Checkout</span>
      <svg viewBox="0 0 180 72" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="36" r="9"/><circle cx="12" cy="36" r="3" fill="currentColor"/>
        <path d="M21 36H66"/>
        <g className="return">
          <path d="M66 36C95 36 92 20 118 20H160M168 12C168 0 12 -2 12 23M6 16L12 23L18 16"/>
          <circle cx="168" cy="20" r="8"/>
        </g>
        <g className="branch">
          <path d="M66 36C95 36 92 57 118 57H150M143 50L150 57L143 64"/>
          <path d="M168 47l10 10-10 10-10-10z"/>
        </g>
      </svg>
      <span className="return">Original order</span>
      <span className="branch">Different order</span>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p className="main-result-label">{fault ? 'Defect detected' : 'Control passed'} · sameOrder = {String(retry.sameOrder)}</p>
      <h3>{retry.sameOrder ? 'The original order was returned.' : 'A second order was created.'}</h3>
      <span className="sr-only">Retry status {retry.status}.</span>
    </div>
    {children}
  </div>;
}
