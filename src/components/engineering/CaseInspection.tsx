"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./case-capture.css";

// Coordinates are percentages of the original capture, independent of zoom.
// Structured diagrams and comparisons identify each target with data-point.
export type Observation = readonly [label: string, text: string, region?: readonly [x: number, y: number, width: number, height: number]];

export default function CaseInspection({title, notes, children, capture = false}: {
  title: string;
  notes: readonly Observation[];
  children: ReactNode;
  capture?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [point, setPoint] = useState(0);
  const [native, setNative] = useState(capture);
  const [, text, box] = notes[point];

  useEffect(() => {
    const pane = viewport.current;
    if (!open || !pane) return;
    const target = pane.querySelector<HTMLElement>(`[data-point="${point}"]`);
    target?.scrollIntoView({block:"center", inline:"center", behavior:"instant"});
  }, [open, point, native]);

  return <>
    <button className="inspect-open" type="button" ref={trigger} aria-haspopup="dialog"
      onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6"/>
      </svg>
      Inspect full screen<span className="sr-only"> · {title}</span>
    </button>
    <dialog ref={dialog} className="case-inspection" aria-label={title} onClose={() => {
      setOpen(false);
      trigger.current?.focus({preventScroll:true});
    }}>
      <header>
        <strong>{title}</strong>
        {capture && <button type="button" onClick={() => setNative(!native)}>{native ? "Fit width" : "Actual size"}</button>}
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </header>
      {open && <>
        <div className="inspect-view" ref={viewport} tabIndex={0} role="region" aria-label="Evidence detail" data-detail={point}>
          <div className={native ? "inspect-native" : undefined}>
            {children}
            {box && <i aria-hidden="true" data-point={point} style={{left:box[0]+"%",top:box[1]+"%",width:box[2]+"%",height:box[3]+"%"}}/>}
          </div>
        </div>
        <footer>
          <div role="group" aria-label="Annotations">{notes.map(([label], index) =>
            <button type="button" key={label} aria-pressed={point===index} onClick={() => setPoint(index)}>{label}</button>
          )}</div>
          <span role="status">{text}</span>
        </footer>
      </>}
    </dialog>
  </>;
}
