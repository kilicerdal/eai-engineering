"use client";

import { useState } from "react";

export function ReviewNote({ number }: { number: number }) {
  const [text, setText] = useState("");
  const id = `review-note-${number}`;
  return <>
    <textarea id={id} name={id} rows={3} autoComplete="off"
      placeholder="Reader’s words or observations" onChange={event => setText(event.currentTarget.value)} />
    {/* Print the entire answer even when it extends past the textarea. */}
    {text && <div className="review-answer">{text}</div>}
  </>;
}

export default function PrintReviewGuideButton() {
  return <button type="button" onClick={() => window.print()}>Print this guide</button>;
}
