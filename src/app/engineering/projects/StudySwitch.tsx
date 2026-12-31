"use client";

import {useState, type ReactNode} from "react";

// The artwork and recorded counts arrive from the server. Only the selected
// view changes here. Neither comparison runs a service or requests a model.
export default function StudySwitch({label, views, children}: {
  label: string;
  views: [[string, string], [string, string]];
  children: ReactNode;
}) {
  const [index, select] = useState(0);
  return <figure className="study-switch" data-alternate={index === 1 || undefined}>
    <div role="group" aria-label={label}>
      {views.map(([name], i) => <button type="button" key={name} aria-pressed={index === i} onClick={() => select(i)}>{name}</button>)}
    </div>
    {children}
    <figcaption aria-live="polite">{views[index][1]}</figcaption>
  </figure>;
}
