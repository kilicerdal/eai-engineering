'use client';

import Image from 'next/image';
import {useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {artworkById, type Artwork} from '@/lib/artworks';
import './artwork-viewer.css';

type ViewerProps = {id: string; study?: Artwork; preview?: ReactNode; compact?: boolean};
const whole = {left: 0, top: 0, width: 1, height: 1};

function ArtworkSurface({art, engineering}: {art: Artwork; engineering: boolean}) {
  const canvas = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(false);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const [view, setView] = useState(whole);
  const ratio = art.width / art.height;

  useLayoutEffect(() => {
    const surface = canvas.current;
    const picture = image.current;
    if (!surface || !picture || !zoom || status !== 'loaded') return;
    // Use the image's bounds, excluding any letterboxing and scrollbar gutters.
    function update() {
      if (!surface || !picture) return;
      const bounds = surface.getBoundingClientRect();
      const rect = picture.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const width = Math.min(1, surface.clientWidth / rect.width);
      const height = Math.min(1, surface.clientHeight / rect.height);
      setView({
        left: Math.max(0, Math.min(1 - width, (bounds.left - rect.left) / rect.width)),
        top: Math.max(0, Math.min(1 - height, (bounds.top - rect.top) / rect.height)),
        width, height,
      });
    }
    surface.scrollTo((surface.scrollWidth - surface.clientWidth) / 2, (surface.scrollHeight - surface.clientHeight) / 2);
    surface.addEventListener('scroll', update, {passive: true});
    const observer = new ResizeObserver(update);
    observer.observe(surface);
    observer.observe(picture);
    return () => {
      observer.disconnect();
      surface.removeEventListener('scroll', update);
    };
  }, [zoom, status]);

  return <div className="artwork-panel" style={{'--picture-ratio': ratio} as CSSProperties}>
    <div className="artwork-frame">
      <div ref={canvas} className={`artwork-canvas artwork-canvas--${status}${zoom ? ' artwork-canvas--zoom' : ''}`}
        tabIndex={0} role="region" aria-label={zoom ? 'Artwork viewing area, use arrow keys to pan' : 'Artwork viewing area'}>
        {status !== 'failed' && <Image ref={image} src={engineering ? `/collection/${art.id}.webp` : `/images/heritage/${art.id}.webp`}
          unoptimized={engineering} alt={art.caption} width={art.width} height={art.height} sizes="100vw" loading="eager"
          onLoad={() => setStatus('loaded')} onError={() => setStatus('failed')}/>}
        {status === 'loading' && <p role="status">Loading the complete artwork…</p>}
        {status === 'failed' && <p role="status">The artwork could not load. Close this viewer and try again when your connection is available.</p>}
      </div>
      {zoom && <div aria-hidden="true" className="artwork-edges">
        {view.left > .002 && <i data-edge="left"/>}
        {view.top > .002 && <i data-edge="top"/>}
        {view.left + view.width < .998 && <i data-edge="right"/>}
        {view.top + view.height < .998 && <i data-edge="bottom"/>}
      </div>}
    </div>
    <div className="artwork-view-tools">
      <button disabled={status !== 'loaded'} aria-pressed={zoom} onClick={() => {setView(whole); setZoom(!zoom);}}>
        {zoom ? 'Fit whole artwork' : 'Look closer'}
      </button>
      {zoom && <span className="artwork-locator" aria-hidden="true" style={{aspectRatio: ratio}}>
        <span style={{left: `${100 * view.left}%`, top: `${100 * view.top}%`, width: `${100 * view.width}%`, height: `${100 * view.height}%`}}/>
      </span>}
      <span>{zoom ? 'Scroll in the picture to move. The outline shows your position.' : 'The full composition stays available. Escape closes this viewer.'}</span>
    </div>
  </div>;
}

export default function ArtworkViewer({id, study, preview, compact = false}: ViewerProps) {
  const art = study ?? artworkById(id);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useId();
  const [opened, setOpened] = useState(false);
  if (!art) return null;
  const surface = id === 'balance' ? 'charcoal' : id === 'room-that-remembers' ? 'graphite' : 'midnight';
  return <>
    <button ref={trigger} className={preview ? 'artwork-detail' : 'artwork-open'} aria-haspopup="dialog"
      aria-label={preview ? `Inspect the complete artwork: ${art.title}` : `View artwork: ${art.title}`}
      onClick={() => {setOpened(true); dialog.current?.showModal();}}>
      {preview ?? (compact ? <><span aria-hidden="true">⛶</span> <em>{art.title}</em></> : 'View artwork ⛶')}
    </button>
    <dialog ref={dialog} className="artwork-dialog" aria-labelledby={heading} data-surface={surface}
      data-portrait={art.height > art.width || undefined}
      onClose={() => {setOpened(false); trigger.current?.focus();}}
      onClick={e => {if (e.target === e.currentTarget) dialog.current?.close();}}>
      <header className="artwork-heading">
        <div><small>BEHIND THE ARTWORK</small><h2 id={heading}>{art.title}</h2></div>
        <button autoFocus onClick={() => dialog.current?.close()} aria-label="Close artwork">Close ×</button>
      </header>
      {opened && <div className="artwork-presentation">
        <ArtworkSurface art={art} engineering={!!study}/>
        {study ? <p>{art.transformation}</p> : <details>
          <summary>From the original idea to a future world</summary>
          <p><strong>Inspiration</strong> {art.inspiration}</p>
          <p><strong>Transformation</strong> {art.transformation}</p>
          <p>AI-generated conceptual artwork for eAI. It does not document a real future building, a historical event or a working engineering design.</p>
        </details>}
      </div>}
    </dialog>
  </>;
}
