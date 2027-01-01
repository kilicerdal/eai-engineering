import {
  trainingData, trainClassifier, classify, testSizes, searchGrid, retryRun, number,
  type Settings, type Extras
} from '@/lib/explore-models';

type InteractiveProps = {s:Settings;extras:Extras;onExtras?:(e:Extras)=>void};

function ClassSymbol({label}: {label:number}) {
  return label ? <circle r="14"/> : <path d="M0 -15 15 12H-15Z"/>;
}

export function ClassifierDiagram({s,extras,onExtras}:InteractiveProps) {
  const data=trainingData(s.dataset).map((p,i)=>({...p,label:extras.labels[i]??p.label}));
  const fit=trainClassifier(data);
  const predict=(x:number)=>classify(fit,x,s.threshold);
  // Invert the fitted logistic curve only when both classes occur in the displayed domain.
  const cutoff=predict(0)===predict(1)?null:.5+(Math.log(s.threshold/(1-s.threshold))-fit.b)/(4*fit.w);
  const aligned=cutoff!==null && Math.abs(cutoff-.5)<1e-9;
  const stops=cutoff===null?[0,1]:[0,cutoff,1];
  const pos=(x:number)=>30+x*640;
  const tests=testSizes.map(x=>({x,guess:predict(x),expected:Number(x>=.5)}));
  const mistakes=tests.filter(t=>t.guess!==t.expected);
  const key=cutoff===null?`All sizes predict ${predict(0)?'B':'A'}`:aligned?'Both cutoffs at 0.5':`Model cutoff ${number(cutoff)} · true cutoff 0.5`;

  return <div className="room-ai-grid">
    <p>Training examples · tap A/B to relabel</p>
    <div className="room-examples">
      {data.map((p,i)=><button disabled={!onExtras} key={p.x} aria-label={`Training size ${p.x}, label ${p.label?'B':'A'}. Toggle label`}
        onClick={()=>onExtras?.({...extras,labels:data.map((q,j)=>j===i?1-q.label:q.label)})}>
        {p.x}<strong><svg width="16" height="16" viewBox="-18 -18 36 36" aria-hidden="true" fill={p.label?'#efcb88':'#8dcfde'}><ClassSymbol label={p.label}/></svg>{p.label?'B':'A'}</strong>
      </button>)}
    </div>
    <figure className="room-figure model-plate classification">
      <svg viewBox="0 0 700 275" role="img" aria-label={`${key}. ${mistakes.length?'Incorrect test sizes: '+mistakes.map(t=>t.x).join(', '):'All ten test sizes classified correctly.'}`}>
        <text x="30" y="35">0</text><text x="350" y="35" textAnchor="middle">0.5</text><text x="670" y="35" textAnchor="end">1</text>
        {stops.slice(1).map((end,i)=>{
          const start=stops[i],middle=(start+end)/2,label=predict(middle),width=(end-start)*640;
          return <g key={i}>
            <rect x={pos(start)} y="65" width={width} height="68" fill={label?'#e4bf80':'#82bfcd'}/>
            {width>=80 && <g transform={`translate(${pos(middle)-16} 99)`} fill="#091c28">
              <ClassSymbol label={label}/><text x="24" y="9" className="class-letter">{label?'B':'A'}</text>
            </g>}
          </g>;
        })}
        {cutoff!==null && <path className="model-cutoff" d={`M${pos(cutoff)} 52V211`} stroke="#f4eadc" strokeWidth="3"/>}
        <path className="true-cutoff" d="M338 47H362L350 65Z" fill="#f4eadc"/>
        {tests.map(({x,guess,expected},i)=><g key={x} transform={`translate(${pos(x)} 183)`}>
          {guess!==expected && <g transform="scale(1.75)" fill="#4f2426" stroke="#ff9a90" strokeWidth="1.6" strokeLinejoin="round"><ClassSymbol label={expected}/></g>}
          <g fill={guess?'#e4bf80':'#82bfcd'}><ClassSymbol label={guess}/></g>
          <text y="62" textAnchor="middle">{i+1}</text>
        </g>)}
      </svg>
      <figcaption>
        <strong>{key}</strong>
        <span>▲ A &nbsp; ● B &nbsp; · &nbsp; Filled shapes show predictions. A red outline shows the expected class on a miss.</span>
        <span>Ten fixed test sizes from 0.05 to 0.95. Class B starts at 0.5.</span>
      </figcaption>
    </figure>
    <p>Each change retrains logistic regression locally. Held-out labels stay fixed.</p>
  </div>;
}

// Draw through the centers of the 8 × 8 grid. Round only the turn at each cell.
function routeLine(route:number[]) {
  const centers=route.map(i=>({x:i%8*100+50,y:Math.floor(i/8)*100+50}));
  return centers.map((p,i)=>{
    if(!i) return `M${p.x} ${p.y}`;
    const prev=centers[i-1],next=centers[i+1];
    if(!next||prev.x===next.x||prev.y===next.y) return `L${p.x} ${p.y}`;
    return `L${p.x+(prev.x-p.x)*.25} ${p.y+(prev.y-p.y)*.25} Q${p.x} ${p.y} ${p.x+(next.x-p.x)*.25} ${p.y+(next.y-p.y)*.25}`;
  }).join(' ');
}

export function RouteDiagram({s,extras,progress,onExtras}:InteractiveProps & {progress:number}) {
  const r=searchGrid(s,extras.walls);
  const visible=r.visited.slice(0,Math.max(1,Math.ceil(progress*r.visited.length))),done=progress===1;
  return <div className="room-route">
    <div className="room-grid" role="group" aria-label="Route map. Toggle obstacles. Controls set the start and destination.">
      {Array.from({length:64},(_,i)=>{
        const start=i===s.start,goal=i===s.goal,wall=!start&&!goal&&extras.walls.includes(i),inPath=done&&r.path.includes(i);
        const status=start&&goal?'start and destination':start?'start':goal?'destination':wall?'obstacle':'open';
        return <button key={i} disabled={!onExtras||start||goal} aria-label={`Square ${i}, ${status}`} aria-pressed={wall}
          className={start||goal?'endpoint':wall?'wall':inPath?'path':visible.includes(i)?'visited':''}
          onClick={()=>onExtras?.({...extras,walls:wall?extras.walls.filter(n=>n!==i):[...extras.walls,i]})}>
          {start||goal?<span className={start?'origin':'destination'}>{start&&goal?'S/G':start?'S':'G'}</span>:wall?'×':''}
        </button>;
      })}
      {done&&r.path.length>1&&<svg className="route-line" viewBox="0 0 800 800" aria-hidden="true">
        <path d={routeLine(r.path)} fill="none" stroke="#ffcf7d" strokeWidth="11" strokeLinecap="round"/>
      </svg>}
    </div>
    <p>S start · G goal · × obstacle · blue explored · gold shortest path</p>
    <p>{done?(r.path.length?`${r.path.length-1} steps · ${r.visited.length} expanded cells.`:'No route connects these squares.'):`Expanded ${visible.length} of ${r.visited.length} cells. Scrub to the end to reveal the path.`}</p>
  </div>;
}

export function RetryDiagram({s,progress}:{s:Settings;progress:number}) {
  const r=retryRun(s),time=progress*(s.delay+s.retries*s.timeout);
  const position=(ms:number)=>170+348*ms/r.replyTime;
  const row=(i:number)=>112+i*70;
  const responseY=row(r.attempts);
  const latestReuse=r.events.filter(e=>e.time<=time&&e.order===1).length-1;
  return <div className="room-timeline">
    <p>One logical request · simulated time {number(time)}&nbsp;ms</p>
    <figure className="room-figure model-plate retry-flow">
      <svg viewBox={`0 0 700 ${responseY+48}`} aria-hidden="true">
        <text x="25" y="36">Attempt</text><text x="620" y="36" textAnchor="middle">Order</text>
        <path d="M170 60H518" stroke="#87acbe" strokeWidth="2"/>
        {[0,r.replyTime/2,r.replyTime].map(ms=><g key={ms}>
          <path d={`M${position(ms)} 52v16`} stroke="#87acbe" strokeWidth="2"/>
          <text x={position(ms)} y="36" textAnchor="middle">{ms} ms</text>
        </g>)}
        <path d={`M47 92h-14v${row(r.attempts-1)-72}h14`} fill="none" stroke="#94c3d2" strokeWidth="3"/>
        {r.events.map((e,i)=>{
          const x=position(e.time),y=row(i),arrived=e.time<=time;
          const reused=i>0&&e.order===1;
          return <g key={e.time} className={arrived?'arrived':'pending'}>
            <text x="83" y={y+8} textAnchor="middle">{i+1}</text>
            {arrived ? <>
              <path d={`M${x} 60V${y}`} stroke="#809da9" strokeWidth="2" strokeDasharray="5 5"/>
              <path d={`M${x} ${y}H${reused?621:571}`} stroke={reused?'#91dace':'#ecc484'} strokeWidth="3"/>
              <circle cx={x} cy={y} r="7" fill="#edf8f8"/>
              <text x={x} y={y+33} textAnchor="middle">{e.time} ms</text>
              {!reused&&<g>
                <rect x="571" y={y-23} width="100" height="46" rx="9" fill="#383525" stroke="#ecc484" strokeWidth="2"/>
                <text x="621" y={y+9} textAnchor="middle">#{e.order}</text>
              </g>}
            </>:<text x="170" y={y+8}>Waiting</text>}
          </g>;
        })}
        {latestReuse>0&&<g className="order-return">
          <path d={`M621 ${row(latestReuse)}V142`} stroke="#91dace" strokeWidth="3"/>
          <path d="M621 136l-10 16h20z" fill="#91dace"/>
        </g>}
        {time>=r.replyTime&&<g>
          <path d={`M518 60V${responseY}H394`} stroke="#97dff0" strokeWidth="2.5" fill="none" strokeDasharray="6 6"/>
          <path d={`M385 ${responseY}l16-9v18z`} fill="#97dff0"/>
          <text x="375" y={responseY+9} textAnchor="end">First reply · {r.replyTime} ms</text>
        </g>}
      </svg>
      <ol className="sr-only">
        {r.events.map((e,i)=><li key={e.time}>{e.time<=time?`${e.time} ms · attempt ${i+1}: ${e.text} #${e.order}`:`Attempt ${i+1} has not arrived`}</li>)}
      </ol>
      <figcaption>{latestReuse>0?'The return line leads back to order #1.':'Each numbered endpoint is a committed order.'} {time>=r.replyTime?`First response at ${r.replyTime} ms.`:'The client is waiting for the first response.'}</figcaption>
    </figure>
    <p>No requests or orders are sent outside this teaching model.</p>
  </div>;
}
