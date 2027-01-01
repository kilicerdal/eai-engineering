import './study-figures.css';
import type { ArtFact } from '@/lib/art/facts';
import { factLabels } from '@/lib/art/facts';
import { signatureStudies } from '@/lib/art/research';

const materials = [
  <g key="wall">
    <path d="M5 15 22 5h35v36L41 52H5z" fill="#dfd4bc"/>
    <path d="M5 15h36v37m0-37L57 5M5 27h36M5 40h36M17 15v12m15-12v12M23 27v13m-9 0v12m16-12v12"/>
    <path d="m45 18 8-5m-8 10 8-5m-8 10 8-5m-8 10 8-5m-8 10 8-5m-8 10 8-5" stroke="#967046"/>
  </g>,
  <g key="paint">
    <path d="M6 41Q18 24 40 37L28 48Q19 45 5 53Z" fill="#b76742" stroke="none"/>
    <path d="M11 46 22 41m-8 1 9-4" stroke="#e6c497"/>
    <path d="M30 24 54 4q4-2 5 3L39 32Z" fill="#d8c09b"/>
    <path d="m30 24-6 6 9 9 6-7z" fill="#f6eeda"/>
    <path d="M24 30Q18 32 16 45 31 45 33 39Z" fill="#78452d"/>
    <path d="m22 39 5-5m-2 8 5-5" stroke="#e7ce9e"/>
  </g>,
  <g key="repair">
    <path d="M5 7h53v43H5Z" fill="#e0d1b8"/>
    <path d="M25 7 21 18 28 23 17 32 23 41 18 50H5V7Z" fill="#b3875e" stroke="none"/>
    <path d="M29 7 26 17 35 21 24 33 29 37 24 50" strokeDasharray="2 3"/>
    <path d="m34 31 20-20 4 4-19 21-11 5z" fill="#fff9eb"/>
    <path d="m34 31 5 5m-5 7 14-4-7 6 10-2" stroke="#875036"/>
  </g>,
];

export function MaterialSequence({ steps, mural }: { steps: string[]; mural: boolean }) {
  return <ol className="art-making-sequence art-study-steps" role="list">
    {steps.map((text, i) => <li key={text}>
      <span aria-hidden="true">{i+1}</span>
      {mural && <svg aria-hidden="true" viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">{materials[i]}</svg>}
      <p>{text}</p>
    </li>)}
  </ol>;
}

export function Refectory({ caption }: { caption: string }) {
  return <figure className="art-room-diagram art-study-room">
    <div>
      <svg role="img" aria-label="A sightline links the middle of the painted table to a shared table in the dining room." viewBox="0 0 560 300" fill="none" stroke="#667369" strokeWidth="1.5">
        <path fill="#e3dece" d="M16 16H544V284H16Z"/>
        <path d="M16 16 99 70H461L544 16M99 70V211H461V70M99 211 16 284M461 211 544 284"/>
        <path d="M76 16 140 70M145 16 187 70M214 16 234 70M346 16 326 70M415 16 373 70M484 16 420 70M44 34H516M69 50H491M140 211 76 284M187 211 145 284M373 211 415 284M420 211 484 284" opacity=".48"/>
        <path fill="#fbf5e5" d="M99 70H461V211H99Z"/>
        <path fill="#a4a48d" d="M146 79H414V187H146Z"/>
        <path d="M146 79 214 104H346L414 79M214 104V151H346V104M146 187 214 151M414 187 346 151"/>
        <path fill="#e2dfca" d="M241 119H256V146H241ZM268 112H292V146H268ZM304 119H319V146H304Z"/>
        <path fill="#f9f3dc" d="M171 154H389V175H171Z"/>
        <path d="M167 154H393" stroke="#9b512b" strokeWidth="4"/>
        <path d="M127 251V277H144V251M416 251V277H433V251" fill="#968265"/>
        <path fill="#f9f3dc" d="M159 224H401L453 255H107Z"/>
        <path fill="#af794e" d="M107 255H453V262H107Z"/>
        <path d="M280 154V240" stroke="#903f1c" strokeWidth="3" strokeDasharray="6 4"/>
        <g fill="#993f16" stroke="#fff9ec" strokeWidth="2"><circle cx="280" cy="154" r="6"/><circle cx="280" cy="240" r="6"/></g>
        <path d="M288 154H560M288 240H560" stroke="#8d4d22" strokeDasharray="4 3"/>
      </svg>
      <span>Painted table</span><span>Shared dining table</span>
    </div>
    <figcaption>{caption} Spatial interpretation only, not to scale.</figcaption>
  </figure>;
}

export function CustodyDates() {
  const [, ...events] = signatureStudies['vermeer-01'].provenance;
  return <dl className="art-study-custody">
    <div><dt>Undated gap</dt><dd>Early ownership remains untraced.</dd></div>
    {events.map(([year, text]) => <div key={year}><dt>{year}</dt><dd>{text}</dd></div>)}
  </dl>;
}

export function EvidenceLabel({ kind }: { kind: ArtFact['kind'] }) {
  return <small className="art-study-evidence">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {kind === 'observation' ? <><path d="M1 12Q12 -2 23 12Q12 26 1 12Z"/><circle cx="12" cy="12" r="3.7"/></>
        : kind === 'documented' ? <path d="M2 4H22V8H2ZM4 8V20H20V8M9 12h6"/>
        : <><circle cx="12" cy="12" r="9" strokeDasharray="3 3"/><path d="M9 9a3 3 0 1 1 4 3l-1 1v1m0 3v.1"/></>}
    </svg>
    {factLabels[kind]}
  </small>;
}

// Interpretive eye lines. The dashed horizontal remains fixed in all three studies.
const poses = [
  { angle: 12, label: 'Central sketch', direction: 'slightly down to the right' },
  { angle: 44, label: 'Head study', direction: 'steeply down to the right' },
  { angle: -22, label: 'Virgin in the altarpiece', direction: 'down to the left' },
];

export function HeadStudy({ index }: { index: number }) {
  const { angle, label, direction } = poses[index];
  return <div className="art-study-tilt">
    <svg viewBox="0 0 130 72" role="img" aria-label={`${label}. The eye line slopes ${direction} against a level reference.`} fill="none">
      <g transform={`rotate(${angle} 65 36)`} stroke="#504d3f" strokeWidth="1.5" strokeLinecap="round">
        <path d="M44 32Q43 10 62 7 83 6 85 29 83 53 67 64 60 65 51 54L47 43Z" fill="#e2d6bd"/>
        <path d="M49 34Q54 30 59 34M70 34Q75 31 80 34M66 36 63 47 68 47M60 53Q65 55 70 53"/>
        <path d="M45 29Q58 27 66 13Q73 21 85 26M47 21Q55 20 60 14M40 33Q36 13 56 6" opacity=".6"/>
        <path d="M22 36H108" stroke="#9b4826" strokeWidth="2.5"/>
      </g>
      <path d="M3 36H127" stroke="#3c574f" strokeWidth="1.5" strokeDasharray="4 3"/>
      <circle cx="65" cy="36" r="3" fill="#9b4826"/>
    </svg>
    <span>{label}<small>Eye line against level</small></span>
  </div>;
}
