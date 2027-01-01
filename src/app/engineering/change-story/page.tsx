import ChangeStory from '@/components/engineering/ChangeStory';
import review from '../../../../public/evidence/change-story-review.json';
import capture from '../../../../public/evidence/checkout-scenarios.json';
export const metadata={title:'Follow one public change | eAI Engineering',description:'A public checkout capture change, its recorded observations, related regression source and a tiny reproducible browser model.'};
function ReplayGap() {
  return <figure className="replay-gap">
    <figcaption>Authored scenario · after a lost reply</figcaption>
    <svg viewBox="0 0 480 62" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M80 32H188M292 32H400M393 26L400 32L393 38"/>
      <path d="M188 32H219M261 32H292" strokeDasharray="3 6"/>
      <g fill="#12374a">
        <circle cx="80" cy="32" r="21"/>
        <circle cx="400" cy="32" r="21"/>
      </g>
      <path d="M70 32L78 39L91 24M393 27a7 7 0 1 1 10 6Q400 35 400 38M400 43V44"/>
      <g stroke="#e6be77">
        <circle cx="240" cy="32" r="21" strokeDasharray="4 5"/>
        <path d="M231 29a10 10 0 1 1 2 10M230 21V30H239"/>
      </g>
    </svg>
    <div><span>Order written</span><span>Retry missing from capture</span><span>Same order?</span></div>
  </figure>;
}

function ReplayCoverage() {
  const cases = ['Concurrent', 'Changed content', 'Sequential retry'];
  const stages = ['Before', 'After'];
  const results = [['✓', '✓', 'Absent'], ['✓', '✓', 'Added']];
  // On a phone the long case names need a column of their own.
  return <div className="replay-coverage">
    {[false,true].map(narrow=>{
      const rows = narrow ? cases : stages;
      const columns = narrow ? stages : cases;
      return <table key={String(narrow)} className={narrow ? 'replay-narrow' : 'replay-wide'}>
        <caption>Cases in the checkout capture</caption>
        <thead><tr><th scope="col">{narrow?'Case':'Script'}</th>
          {columns.map(label=><th key={label} scope="col">{label}</th>)}
        </tr></thead>
        <tbody>{rows.map((label,i)=><tr key={label}>
          <th scope="row">{label}</th>
          {columns.map((column,j)=>{
            const result = narrow ? results[j][i] : results[i][j];
            return <td key={column} className={result==='Added'?'replay-new':undefined}>{result}</td>;
          })}
        </tr>)}</tbody>
      </table>;
    })}
  </div>;
}

function SnapshotHistory() {
  const events = [
    {stamp:review.committedAt, label:'Committed'},
    {stamp:capture.capturedAt, label:'Capture recorded'},
    {stamp:review.reviewedOn, label:'Source reviewed'},
  ].sort((a,b)=>a.stamp.localeCompare(b.stamp));
  const dates = [...new Set(events.map(({stamp})=>stamp.slice(0,10)))];
  return <div className="snapshot-history">
    <dl className="snapshot-dates">
      {dates.map(date=><div key={date}>
        <dt><time dateTime={date}>{date}</time></dt>
        {events.filter(event=>event.stamp.startsWith(date)).map(({stamp,label})=>
          <dd key={label}>{label}{stamp.includes('T') && <time dateTime={stamp}>{stamp.slice(11,19)} UTC</time>}</dd>)}
      </div>)}
    </dl>
    <div className="snapshot-commit">
      Public source commit
      <code>{review.commit}</code>
    </div>
  </div>;
}

export default function Page(){if(review.commit!==capture.source.commit)throw Error('The public change and capture source pins differ.');return <ChangeStory review={review} capture={capture} gap={<ReplayGap/>} coverage={<ReplayCoverage/>} history={<SnapshotHistory/>}/>;}
