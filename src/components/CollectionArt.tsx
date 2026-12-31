"use client";

import Image from "next/image";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import "./collection-art.css";

type Artwork = { title: string; src: string; caption: string };
const plates: Record<string, string> = {
  "/collection/foundry.webp": "01",
  "/collection/optics.webp": "02",
  "/collection/stacks.webp": "03",
  "/collection/desk.webp": "04",
};

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export default function CollectionArt({ title, src, caption }: Artwork) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const description = useId();
  const [opened, setOpened] = useState(false);
  const [magnified, setMagnified] = useState(false);
  const [ratio, setRatio] = useState(0);

  // Keep position in image percentages, independent of scaling and letterboxing.
  function position(x: number, y: number) {
    if (!lens.current) return;
    lens.current.style.setProperty("--x", String(clamp(x)));
    lens.current.style.setProperty("--y", String(clamp(y)));
  }

  function inspect(event: PointerEvent<HTMLDivElement>) {
    if (!lens.current || !event.isPrimary) return;
    const frame = event.currentTarget.getBoundingClientRect();
    position(100 * (event.clientX - frame.left) / frame.width,
             100 * (event.clientY - frame.top) / frame.height);
  }

  function nudge(event: KeyboardEvent<HTMLDialogElement>) {
    if (!lens.current || event.altKey || event.metaKey || event.ctrlKey) return;
    const step = event.shiftKey ? 10 : 2;
    const x = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
    const y = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
    if (!x && !y) return;
    event.preventDefault();
    const style = lens.current.style;
    position(Number(style.getPropertyValue("--x") || 50) + x,
             Number(style.getPropertyValue("--y") || 50) + y);
  }

  return <div className="edition-art">
    <button type="button" className="art-trigger" aria-haspopup="dialog"
      aria-label={`View artwork · ${title}`}
      onClick={() => { setOpened(true); dialog.current?.showModal(); }}>
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5" />
      </svg>
      <span>{title}</span>
    </button>
    <dialog ref={dialog} className="art-viewer" aria-label={title}
      aria-describedby={description} onKeyDown={nudge}
      onClose={() => { setOpened(false); setMagnified(false); setRatio(0); }}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="art-tools">
        <span className="art-title">{title}</span>
        <button type="button" aria-pressed={magnified} aria-describedby={description}
          disabled={!ratio} onClick={() => setMagnified(!magnified)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="10" cy="10" r="7"/>
            <path d="M15 15l6 6M6 10h8"/>
            {!magnified && <path d="M10 6v8"/>}
          </svg>
          Magnify
        </button>
        <button type="button" aria-label="Close artwork" onClick={() => dialog.current?.close()}>
          <span>Close</span>
          <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 3l14 14M3 17L17 3" />
          </svg>
        </button>
      </div>
      <div className="art-stage">
        {opened && <div className="art-print" data-wide={ratio > 1.2 || undefined} style={{ "--ratio": ratio || 1 } as CSSProperties}
          onPointerDown={event => {
            if (!magnified) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            inspect(event);
          }}
          onPointerMove={inspect}>
          <Image src={src} alt={title} width={1800} height={950} unoptimized draggable={false}
            onLoad={({ currentTarget }) => setRatio(currentTarget.naturalWidth / currentTarget.naturalHeight)} />
          {magnified && <span aria-hidden="true" ref={lens} className="art-lens"
            style={{ "--art": `url("${src}")` } as CSSProperties} />}
        </div>}
      </div>
      <div id={description} className="art-caption" aria-live="polite">
        {!magnified && plates[src] && <small>Workshop studies · {plates[src]} / 04</small>}
        {magnified ? "Move the 2× lens with your pointer, touch or arrow keys." : caption}
      </div>
    </dialog>
  </div>;
}
