import 'server-only';

// The original 950 × 733 painting stays available in the gallery. Articulate
// its beam at the brass pivot and counter-rotate the two hanging pans.
const cuts = {
  pillar: 'M487 11H496L503 43Q529 52 506 89L511 104 506 150 521 174 507 211 510 350Q539 408 513 424L539 475 555 529 583 552 632 606 638 633H344V611L377 595 408 546 424 542 448 489 444 463 469 423Q450 394 474 349L477 212 463 176 473 99 478 86Q454 56 482 41Z',
  beam: 'M210 160Q217 119 271 136Q328 156 408 111Q449 93 478 110L503 110Q529 94 576 116Q667 156 720 140Q773 132 773 166Q770 177 754 179L737 176Q730 172 728 164Q663 179 567 152Q545 146 537 163L442 163Q415 142 389 155Q294 173 264 159L251 175H219Z',
  left: 'M94 454Q154 447 220 449L175 398 202 377 227 402 280 337 312 340 243 449Q340 448 376 456L374 463 362 465Q337 503 234 500Q143 502 107 464L94 461Z',
  right: 'M603 455Q633 451 700 449A62 62 0 1 1 782 449Q854 450 881 457L879 464 867 465Q835 502 741 500Q649 502 617 465L603 462Z',
};

// A short pair of links alternates face-on and edge-on views. Aim each
// strand at its own rim eyelet and fit complete pairs between the pins.
function Suspension({id,x,y}:{id:string;x:number;y:number}){
  const drop=450-y-28;
  return <g transform={'translate('+x+' '+y+')'} stroke={'url(#'+id+'-brass)'} fill="none">
    <rect x="-3" y="-2" width="6" height="22" rx="3" fill={'url(#'+id+'-brass)'}/>
    <circle cy="23" r="7" strokeWidth="3"/>
    {[-124,0,124].map(offset=><g key={offset}>
      <use href={'#'+id+'-strand'}
        transform={'translate(0 28) rotate('+(-Math.atan2(offset,drop)*180/Math.PI).toFixed(2)+') scale(1 '+(Math.hypot(offset,drop)/264).toFixed(4)+')'}/>
      <circle cx={offset} cy={drop+28} r="6" strokeWidth="2.6"/>
    </g>)}
  </g>;
}
export default function Balance({restored=false}:{restored?:boolean}) {
  const id=restored?'ri-restored':'ri-candidate';
  const piece=(name:keyof typeof cuts)=><use href={'#'+id} clipPath={`url(#${id}-${name})`}/>;
  return <>
    {!restored && <span className="ri-penny-rim" aria-hidden="true"/>}
    <svg className={restored?'ri-restored':'ri-scale'} viewBox="0 0 950 733"
    preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={id+'-brass'} x1="0" y1=".25" x2="1" y2=".36">
        <stop stopColor="#b37730"/><stop offset=".36" stopColor="#fff5be"/>
        <stop offset=".62" stopColor="#edae52"/><stop offset="1" stopColor="#714318"/>
      </linearGradient>
      <g id={id+'-strand'} strokeWidth="2.7">
        {Array.from({length:12},(_,i)=><path key={i} transform={'translate(0 '+i*22+')'}
          d="M-3 4a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM-1 11h2v12h-2Z"/>)}
      </g>
      <image id={id} href="/collection/balance.webp" width="950" height="733"/>
      {Object.entries(cuts).map(([name,d])=><clipPath id={id+'-'+name} key={name}>
        <path d={d} clipRule="evenodd"/>
      </clipPath>)}
      <radialGradient id={id+'-shade'}>
        <stop stopColor="#020c0e" stopOpacity=".86"/><stop offset="1" stopColor="#020c0e" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={id+'-ground'}>
        <stop stopColor="#5a4930"/><stop offset="1" stopColor="#071b20"/>
      </radialGradient>
    </defs>
    <path d="M0 0H950V733H0Z" fill={'url(#'+id+'-ground)'}/>
    <g fill="none" stroke="#edd4a8" opacity=".38">
      <path d="M30 28H920V705H30ZM475 0V733M0 167H950" strokeDasharray="4 6"/>
      <circle cx="491" cy="168" r="267" strokeWidth="9" strokeDasharray="2 12"/>
      <path d="M60 654H890M270 665H680M385 676H565" strokeWidth="2"/>
    </g>
    <g className="ri-beam" style={{transformOrigin:'491px 152px'}}>
      {piece('beam')}
      {([['left',238,158],['right',745,160]] as const).map(([side,x,y])=>
        <g key={side} style={{transformOrigin:x+'px '+y+'px'}}>
          <g className="ri-pendant" style={{transformOrigin:x+'px '+y+'px'}}>
            <ellipse cx={x} cy="505" rx="129" ry="6" fill={'url(#'+id+'-shade)'}/>
            <Suspension id={id} x={x} y={y}/>
            {piece(side)}
            {side==='right' && <image href="/collection/ri-penny-rim.svg" width="950" height="733"/>}
          </g>
        </g>
      )}
    </g>
    {piece('pillar')}
  </svg></>;
}
