import 'server-only';

// The original 950 × 733 painting stays available in the gallery. Articulate
// its beam at the brass pivot and counter-rotate the two hanging pans.
const cuts = {
  pillar: 'M487 11H496L503 43Q529 52 506 89L511 104 506 150 521 174 507 211 510 350Q539 408 513 424L539 475 555 529 583 552 632 606 638 633H344V611L377 595 408 546 424 542 448 489 444 463 469 423Q450 394 474 349L477 212 463 176 473 99 478 86Q454 56 482 41Z',
  beam: 'M210 160Q217 119 271 136Q328 156 408 111Q449 93 478 110L503 110Q529 94 576 116Q667 156 720 140Q773 132 773 166L765 177 727 179 721 164Q663 179 567 152Q545 146 537 163L442 163Q415 142 389 155Q294 173 264 159L251 175H219Z',
  left: 'M229 155H247V185L365 451 376 457 353 485Q241 521 117 485L92 455 104 448 226 189ZM234 210L120 449H208L173 399 201 376 227 403ZM246 212L244 389 280 337 312 339 240 447H354Z',
  right: 'M736 157H754V190L881 458 851 488Q734 519 636 485L603 455 616 448 739 190ZM743 204L628 449H699Q647 363 742 337ZM754 206V339Q833 365 778 449H866Z',
};
export default function Balance({restored=false}:{restored?:boolean}) {
  const id=restored?'ri-restored':'ri-candidate';
  const piece=(name:keyof typeof cuts)=><use href={'#'+id} clipPath={`url(#${id}-${name})`}/>;
  return <svg className={restored?'ri-restored':'ri-scale'} viewBox="0 0 950 733"
    preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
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
          <ellipse cx={x} cy="505" rx="129" ry="6" fill={'url(#'+id+'-shade)'}/>
          {piece(side)}
        </g>
      )}
    </g>
    {piece('pillar')}
  </svg>;
}
