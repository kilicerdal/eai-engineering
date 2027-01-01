'use client';
import {useState} from 'react';
import './change-plates.css';
import Link from 'next/link';
import ProjectLens from '../ProjectLens';
import EvidenceReceipt from '../EvidenceReceipt';
import {runRetryExample,type RetryMode} from '../../../public/examples/retry-contract.mjs';
type Review={commit:string;committedAt:string;reviewedOn:string;reviewScope:string;repository:string;commitUrl:string;changedFile:string;testFile:string;patch:string};
type Capture={capturedAt:string;source:{commit:string};cases:{id:string;requestStatuses:number[];orderCount:number;distinctSuccessfulOrderIdentities:number;stockBefore:number;stockAfter:number;cartCount:number}[]};
const decisions=[{title:'Reuse the same identity and content',why:'Fits a retry of the same intended operation. The implementation must define identity scope, payload comparison and retention; a key alone is not a complete guarantee.'},{title:'Give the retry a new identity',why:'Fits a genuinely new purchase, but loses the connection to an earlier operation when you meant to retry. The server cannot reliably infer that shared intent from two independent identities.'},{title:'Only increase the timeout',why:'May reduce unnecessary retries when responses are merely slow. It cannot guarantee that a response arrives or prevent duplicate effects. Timeout and retry identity address different concerns.'}];
// These are paired teaching excerpts. The gutter indexes the excerpts, not the repository.
function ReplayExcerpts() {
  return (
    <div className="change-pair replay-excerpts" role="group" aria-label="Selected excerpts">
      <div className="excerpt-pair">
        <span aria-hidden="true">01</span>
        <article>
          <h3>Before · selected excerpt</h3>
          <code>{"['concurrent', 'changed-payload']"}</code>
        </article>
        <article>
          <h3>After · selected excerpt</h3>
          <code>[<ins>{"'replay', "}</ins>{"'concurrent', 'changed-payload']"}</code>
        </article>
      </div>
      <div className="excerpt-pair">
        <span aria-hidden="true">02</span>
        <article>
          <span className="excerpt-context">Before</span>
          <code><del>{"// No separate sequential replay capture"}</del></code>
        </article>
        <article>
          <span className="excerpt-context">After</span>
          <code><ins>{"// replay statuses: [201, 200]"}</ins></code>
        </article>
      </div>
    </div>
  );
}

function InventoryMarks({remaining}: {remaining: number}) {
  return (
    <div className="stock-rail" aria-hidden="true">
      {Array.from({length:20}, (_, index) => <i key={index} data-depleted={index >= remaining || undefined}/>)}
    </div>
  );
}

export default function ChangeStory({review,capture}:{review:Review;capture:Capture}){const [step,setStep]=useState(0),[decision,setDecision]=useState<number|null>(null),[showDecision,setShowDecision]=useState(false),[mode,setMode]=useState<RetryMode>('same-key'),[result,setResult]=useState<ReturnType<typeof runRetryExample>|null>(null);const base=review.repository+'/blob/'+review.commit;return <main className="your-space change-story"><div className="space-wrap"><div className="welcome-top"><Link href="/engineering">← Engineering Studio</Link><Link href="/start">Start here →</Link></div><header><small>FOLLOW ONE PUBLIC CHANGE</small><h1>The order succeeded.<br/>The reply didn’t arrive.</h1><p>An authored failure scenario: the client cannot tell whether checkout committed. Before retrying, what should the system preserve?</p><p>This is an illustration of uncertainty, not a claim that this network incident occurred in the recorded capture.</p></header><details><summary>The same evidence, in everyday language</summary><ProjectLens/></details><nav className="path-steps" aria-label="Public change walkthrough">{['The gap','The change','The evidence'].map((s,i)=><button key={s} aria-current={step===i?'step':undefined} onClick={()=>setStep(i)}>{i+1}. {s}</button>)}</nav><section className="change-active" aria-label="Current public change step">{step===0?<><h2>A passing capture can still leave a question open.</h2><p>Before this public change, the capture script included concurrent submissions and changed content, but not its own sequential replay case. The change adds that case. It does not introduce checkout idempotency itself.</p><fieldset><legend>For a retry of the same intended purchase, what would you choose?</legend>{decisions.map((d,i)=><label className="insight-choice" key={d.title}><input type="radio" name="retry-decision" checked={decision===i} onChange={()=>{setDecision(i);setShowDecision(false);}}/>{d.title}</label>)}</fieldset><button disabled={decision===null} onClick={()=>setShowDecision(true)}>Compare the trade-off</button>{showDecision&&decision!==null&&<p role="status">{decisions[decision].why}</p>}<p>These are authored design explanations. The recorded case below establishes only its own observed outcomes.</p><button onClick={()=>setStep(1)}>Inspect the real change →</button></>:step===1?<><h2>Make the missing replay case explicit.</h2><p>The script now includes replay alongside concurrent and changed-payload scenarios. The replay keeps the shipping content the same and expects creation followed by reuse: 201, then 200. Existing assertions also inspect order count, stock, cart and order identity.</p><ReplayExcerpts/><p>The excerpts above simplify the diff for explanation. Inspect the full patch and pinned files to check the implementation.</p><details><summary>Full public patch · {review.changedFile}</summary><pre>{review.patch}</pre></details><p><a href={review.commitUrl} target="_blank" rel="noreferrer">Open the actual commit diff ↗</a></p><p><a href={base+'/'+review.changedFile} target="_blank" rel="noreferrer">Read the pinned capture script ↗</a></p><button onClick={()=>setStep(2)}>Inspect the recorded observations →</button></>:<><h2>Check more than the HTTP status.</h2><p>The website’s historical capture pins the same source commit. Concurrent statuses are a sorted set of responses, not a timeline.</p><div className="change-table-wrap"><table><caption>Recorded synthetic PostgreSQL capture</caption><thead><tr><th scope="col">Case</th><th scope="col">Statuses</th><th scope="col">Orders / identities</th><th scope="col">Stock</th><th scope="col">Cart</th></tr></thead><tbody>{capture.cases.map(c=><tr key={c.id}><th scope="row">{c.id}</th><td>{c.requestStatuses.join(', ')}</td><td>{c.orderCount} / {c.distinctSuccessfulOrderIdentities}</td><td>{c.stockBefore} → {c.stockAfter}</td><td>{c.cartCount}</td></tr>)}</tbody></table></div><h3>The related regression assertions</h3><p>The pinned regression source checks concurrent same-key requests and replay across sessions. Its assertions cover response statuses, identity and inventory. Inspecting this source is not a fresh test run.</p><a href={base+'/'+review.testFile+'#L128'} target="_blank" rel="noreferrer">Read the public regression tests ↗</a><p><Link href="/evidence/checkout-scenarios.json" target="_blank">Inspect the recorded JSON →</Link></p><EvidenceReceipt kind="Historical recorded capture" performed="A bundled record of three synthetic local PostgreSQL cases, tied to a public source commit." notPerformed="No repository service, database, cloud resource or AI model runs when you view this page. The regression suite was not rerun for this update." source={review.commitUrl} sourceLabel="Inspect the pinned public change" recordedAt={capture.capturedAt} reviewedOn={review.reviewedOn}/></>}</section><details className="change-example"><summary>Try a tiny reproducible example · optional</summary><h2>One retry. One intended effect.</h2><p>An authored sequential model computed in your browser. It is separate from the recorded PostgreSQL implementation and does not simulate a network outage.</p><label>Choose a request pattern<select value={mode} onChange={e=>{setMode(e.target.value as RetryMode);setResult(null);}}><option value="same-key">Same identity, same content</option><option value="changed-payload">Same identity, changed content</option><option value="new-key">Different identity on a supposed retry</option></select></label><button onClick={()=>setResult(runRetryExample(mode))}>Run the browser example</button>{result&&<article aria-label="Browser example result"><h3>Calculated sequential result</h3><p>Statuses: {result.first.status}, {result.retry.status}. Orders: {result.orderCount}. Stock: 20 → {result.stock}.</p><InventoryMarks remaining={result.stock}/><p>{result.singleEffect?'The model kept one intended effect.':'The model treated different identities as two operations. It cannot infer that you intended a retry.'}</p><p>These values came from the small browser model, not a database run.</p></article>}<EvidenceReceipt kind="Browser calculation" performed="A deterministic sequential JavaScript model of two requests and a stock counter." notPerformed="No persistence, concurrency, authentication, cart, payments, real network loss, repository test execution or AI generation." source="/examples/retry-contract.mjs" sourceLabel="Inspect or download the complete example"/><div className="learning-actions"><a href="/examples/retry-contract.mjs" download>Download the runnable example ↓</a><a href="/examples/retry-contract-README.txt" download>Download expected results & limits ↓</a></div><p>Run with Node.js 20 or later: <code>node retry-contract.mjs</code>. No packages or credentials are needed. Nothing is executed on your computer by downloading.</p></details><section className="change-freshness"><h2>Know which snapshot you’re seeing.</h2><p>Public source commit: <code>{review.commit}</code>.</p><dl className="snapshot-dates">
  <div><dt>Committed</dt><dd><time dateTime={review.committedAt}>{review.committedAt.slice(0,10)}</time></dd></div>
  <div><dt>Capture recorded</dt><dd><time dateTime={capture.capturedAt}>{capture.capturedAt.slice(0,10)}</time></dd></div>
  <div><dt>Source reviewed</dt><dd><time dateTime={review.reviewedOn}>{review.reviewedOn}</time></dd></div>
</dl><p>{review.reviewScope} This is a pinned historical snapshot; it is not a statement that the current main branch is identical.</p><a href={review.repository+'/commits/main/'} target="_blank" rel="noreferrer">Compare with the current public history ↗</a><p><Link href="/engineering/order-once">Explore the complete checkout case →</Link></p></section></div></main>;}
