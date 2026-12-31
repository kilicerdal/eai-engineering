"use client";
import Image from "next/image";
import { useId, useRef, useState } from "react";

type Capture = {
  src: string;
  title: string;
  demonstrates: string;
  evidence: string;
  limitation: string;
};

export default function ProjectScreenshot({src, title, demonstrates, evidence, limitation}: Capture) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  function close() { dialog.current?.close(); }
  return <>
    <button className="quiet-screenshot-trigger" aria-haspopup="dialog" ref={trigger}
      aria-label={`Enlarge screenshot · ${title}`}
      onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      <Image src={src} width={96} height={60} alt="" unoptimized />
      Enlarge screenshot <span aria-hidden="true">↗</span>
    </button>
    <dialog ref={dialog} className="quiet-screenshot" aria-labelledby={id}
      onClose={() => { setOpen(false); trigger.current?.focus(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <header>
        <h2 id={id}>{title}</h2>
        <button autoFocus onClick={close}>Close screenshot</button>
      </header>
      {open && <Image src={src} alt={demonstrates} width={1280} height={800} unoptimized />}
      <p><strong>What this preview shows:</strong> {demonstrates}</p>
      <p><strong>What it cannot establish:</strong> {limitation}</p>
      <a href={evidence}>Inspect the recorded evidence →</a>
    </dialog>
  </>;
}
