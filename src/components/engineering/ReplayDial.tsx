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
    {fault ? '2 orders · Show control' : '1 order · Show defect'} <span aria-hidden="true">↻</span>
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
    <div aria-live="polite" aria-atomic="true">
      <p className="main-result-label">{fault ? 'DEFECT DETECTED' : 'CONTROL PASSED'}</p>
      <h3>{retry.sameOrder ? 'The original order was returned.' : 'A second order was created.'}</h3>
      <span className="sr-only">Retry status {retry.status}. Order ID {retry.sameOrder ? 'unchanged' : 'changed'}.</span>
    </div>
    {children}
  </div>;
}
