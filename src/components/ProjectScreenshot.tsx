"use client";
import Image from "next/image";
import { useId, useRef, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

type Capture = {
  src: string;
  title: string;
  caption: string;
  preview: string;
  captionInGallery?: string;
  demonstrates: string;
  evidence: string;
  limitation: string;
};

export default function ProjectScreenshot({src, title, caption, preview, captionInGallery, demonstrates, evidence, limitation}: Capture) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  // Deep links can reach a thumbnail before the modal controller hydrates.
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  function close() { dialog.current?.close(); }
  return <>
    <button disabled={!ready} className="quiet-screenshot-trigger" aria-haspopup="dialog" ref={trigger}
      onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      <span className="sr-only">Enlarge screenshot · {title} · </span>
      <span className="capture-crop">
        <Image src={src} alt="" width={1280} height={800} unoptimized />
      </span>
      <b>{captionInGallery ? <>
        <span className="gallery-label" aria-hidden="true">{captionInGallery}</span>
        <span className="capture-description">{preview}</span>
      </> : preview} </b>
      <span>{caption}</span>
      <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="8" cy="8" r="6"/><path d="M13 13l5 5M5 8h6M8 5v6"/>
      </svg>
    </button>
    <dialog ref={dialog} className="quiet-screenshot" aria-labelledby={id}
      onClose={() => { setOpen(false); setZoom(false); trigger.current?.focus(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <header>
        <h2 id={id}>{title}</h2>
        <div>
          <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          <button type="button" autoFocus onClick={close}>Close screenshot</button>
        </div>
      </header>
      {zoom && <small>Scroll inside the screenshot to inspect details.</small>}
      {open && <div className="case-capture" data-zoom={zoom} tabIndex={zoom ? 0 : undefined}
        role="region" aria-label={zoom ? "Enlarged screenshot. Scroll to inspect." : "Recorded screenshot"}>
        <Image src={src} alt={demonstrates} width={1280} height={800} unoptimized />
      </div>}
      <p><strong>What this preview shows:</strong> {demonstrates}</p>
      <p><strong>What it cannot establish:</strong> {limitation}</p>
      <a href={evidence}>Inspect the recorded evidence →</a>
    </dialog>
  </>;
}
