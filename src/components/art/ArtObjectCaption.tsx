import identifiers from '../../../data/art/research/object-identifiers.json';
import type {ArtPainting} from '@/lib/art/collection';
export default function ArtObjectCaption({painting:p}:{painting:ArtPainting}){
  const identifier = identifiers.records.find(r => r.id === p.id);
  return <>
    <strong>{p.title}</strong> · {p.date} · {p.medium}<br/>
    {p.location}
    <details><summary>Object details and image credit</summary>
    {p.dimensions && <>{p.dimensions} (recorded dimensions)<br/></>}
    {identifier && <span id={'object-identifier-'+p.id}>
      {identifier.label}: <strong>{identifier.number}</strong> · <a href={identifier.source} target="_blank" rel="noreferrer">Institutional record ↗</a><br/>
    </span>}
    {p.maker && <>{p.maker}<br/></>}
    <span className="art-image-credit">
      {p.image ? (p.workType ? 'Whole sheet · original proportions' : 'Whole painting · original composition') : 'Reference-only work · institutional image linked'}. A screen view is not actual size or a calibrated color record.<br/>
      {p.credit} · {p.rights}
    </span>
    </details>
    <span className="art-image-links">
      <a href="#work-description">Read the image description ↓</a>
      <a href={p.imageSource} target="_blank" rel="noreferrer">Image source &amp; reuse details ↗</a>
    </span>
  </>;
}
