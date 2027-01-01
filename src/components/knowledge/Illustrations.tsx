import 'server-only';
import type {ReactNode} from 'react';

// All plates share the same inks. Define the foil once per page so a plate
// can appear in the index, the feature and the comparison without duplicate IDs.
const ink = '#0b202b', gold = '#edbd76', paper = '#fff1c9', jade = '#83c8bf', rust = '#e58b63';
const foil = 'url(#kn-foil)';
export function PlateInks() {
  return <svg aria-hidden="true" width="0" height="0" style={{position:'absolute'}}>
    <defs>
      <linearGradient id="kn-foil" x2="1" y2=".42">
        <stop stopColor="#a56937"/><stop offset=".3" stopColor="#ffe4a1"/><stop offset=".53" stopColor="#c88048"/>
        <stop offset=".8" stopColor="#fff0b7"/><stop offset="1" stopColor="#bd7e41"/>
      </linearGradient>
      <linearGradient id="kn-bronze" x2=".58" y2="1">
        <stop stopColor="#f9ce87"/><stop offset=".2" stopColor="#bc7437"/>
        <stop offset=".37" stopColor="#70a892"/><stop offset=".53" stopColor="#275953"/>
        <stop offset=".64" stopColor="#b68346"/><stop offset=".9" stopColor="#ffd297"/>
        <stop offset="1" stopColor="#795027"/>
      </linearGradient>
      <linearGradient id="kn-depth" x2="0" y2="1">
        <stop stopColor="#63b7b9"/><stop offset="1" stopColor="#16455b"/>
      </linearGradient>
      <linearGradient id="kn-fresh-rock">
        <stop stopColor="#f8a45c" stopOpacity="0"/>
        <stop offset=".38" stopColor="#ffb766"/>
        <stop offset=".5" stopColor="#fff4ca"/>
        <stop offset=".62" stopColor="#ffb766"/>
        <stop offset="1" stopColor="#f8a45c" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id="kn-glass" cx=".28" cy=".2" r=".82">
        <stop stopColor="#377677"/><stop offset=".72" stopColor="#0e2834"/><stop offset="1" stopColor="#061621"/>
      </radialGradient>
      <linearGradient id="kn-vial">
        <stop stopColor={jade} stopOpacity=".18"/><stop offset=".13" stopColor={paper} stopOpacity=".5"/>
        <stop offset=".24" stopColor={jade} stopOpacity=".16"/><stop offset=".78" stopColor={ink} stopOpacity=".52"/>
        <stop offset=".95" stopColor={jade} stopOpacity=".32"/><stop offset="1" stopColor={ink} stopOpacity=".2"/>
      </linearGradient>
      <radialGradient id="kn-winter">
        <stop stopColor={paper}/><stop offset=".6" stopColor={gold} stopOpacity=".74"/>
        <stop offset=".87" stopColor={rust} stopOpacity=".12"/><stop offset="1" stopColor={gold} stopOpacity="0"/>
      </radialGradient>
      <clipPath id="kn-loupe"><circle cx="500" cy="162" r="91"/></clipPath>
      <filter id="kn-sky" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".025 .037" numOctaves="4" seed="17"/>
        <feColorMatrix values="2.5 0 0 0 -.75 2.5 0 0 0 -.75 2.5 0 0 0 -.75 0 0 0 0 1"/>
        <feComponentTransfer>
          <feFuncR type="table" tableValues=".05 .17 .54 .97 .8"/>
          <feFuncG type="table" tableValues=".22 .54 .79 .77 .31"/>
          <feFuncB type="table" tableValues=".45 .7 .75 .43 .16"/>
        </feComponentTransfer>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
      <linearGradient id="kn-leaf">
        <stop stopColor="#ebbd74"/><stop offset=".18" stopColor="#fff5d9"/><stop offset=".45" stopColor="#ffe5ab"/>
        <stop offset=".5" stopColor="#c48d59"/><stop offset=".56" stopColor="#ffe0a3"/><stop offset=".83" stopColor="#fff5d9"/><stop offset="1" stopColor="#ebbd74"/>
      </linearGradient>
      <pattern id="kn-verdigris" width="47" height="47" patternUnits="userSpaceOnUse" strokeLinecap="round">
        <path d={repeat(32,i=>'M'+(i*17%47)+' '+(i*i*7%47)+'h1')} stroke="#28655d" strokeWidth="3.5" opacity=".38"/>
        <path d={repeat(14,i=>'M'+(i*i%47)+' '+(i*23%47)+'h1')} stroke="#8ac6a5" strokeWidth="1.8" opacity=".63"/>
      </pattern>
      <pattern id="kn-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
        <path d="M0 8L8 0" stroke={paper} opacity=".38"/>
      </pattern>
    </defs>
  </svg>;
}

const repeat = (n:number, line:(i:number)=>string) => Array.from({length:n},(_,i)=>line(i)).join('');
const dot = (x:number,y:number,r:number) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const ticks = (r:number,n:number) => repeat(n,i=>{
  const angle=2*Math.PI*i/n;
  const at=(length:number)=>[Math.round(length*Math.cos(angle)),Math.round(length*Math.sin(angle))].join(' ');
  return 'M'+at(r)+'L'+at(r-(i%5===0?15:6));
});
const stars = repeat(93,i=>dot(12+i*137%616,8+(i*i*7+i*47)%332,i%3===0?2:1));
const hatch = 'url(#kn-hatch)';

export function Plate({tone,description,children,year}:{tone:string;description:string;children:ReactNode;year?:string}){
  return <svg viewBox="0 0 640 352" className="kn-engraving" role="img" aria-label={description} focusable="false"
    style={{background:`linear-gradient(118deg,#fff4cc0d,transparent 43%,#030c1440),radial-gradient(ellipse at 32% 34%,${tone},#091c27 86%)`}}>
    <g stroke={paper} strokeOpacity=".25" fill="none">
      <path d="M20 18H620V334H20Z" />
      <path strokeWidth="4" strokeDasharray="1 9" d="M20 24H620M20 328H620" />
      <path d="M20 40V18H42M598 18H620V40M20 312V334H42M598 334H620V312" stroke={gold} strokeOpacity=".95" strokeWidth="2"/>
      <path d="M320 18V334M20 176H620" strokeOpacity=".14" strokeDasharray="3 6"/>
    </g>
    <g stroke={gold} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="none">{children}</g>
    {year && <g><path fill={ink} d="M506 282H640V352H506Z" stroke={gold} strokeOpacity=".6"/><text x="620" y="331" className="kn-svg-year" textAnchor="end">{year}</text></g>}
  </svg>;
}

function Gear({x,y,r,teeth}:{x:number;y:number;r:number;teeth:number}) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r} cy="7" stroke="#130f0c" strokeWidth="16" fill="#090d0d"/>
    <circle r={r-7} fill={ink} stroke="url(#kn-bronze)" strokeWidth="17"/>
    <circle r={r-15} stroke="url(#kn-verdigris)" strokeWidth="14"/>
    <circle r={r} stroke="url(#kn-bronze)" strokeWidth="15" strokeLinecap="butt" strokeDasharray={Math.PI*r/teeth}/>
    <circle r={r-27} stroke="#804627" strokeWidth="4"/>
    <circle r={r-20} stroke={paper}/>
    <path d={ticks(r-22,teeth)} stroke={jade}/>
    <path d={ticks(r-18,6)} stroke={foil} strokeWidth="8" transform="scale(.98)"/>
    <path d={`M0 ${18-r}V${r-18}M${18-r} 0H${r-18}`} transform="rotate(27)" strokeWidth="9" stroke={foil}/>
    <circle r="19" cy="4" fill="#402616" stroke={ink}/>
    <circle r="18" fill="url(#kn-bronze)" stroke={paper}/><circle r="8" fill={ink} stroke="#804627"/>
    <circle r="4" fill={foil} stroke="none"/>
  </g>;
}
function Culture(){
  return <g>
    <circle r="142" fill="url(#kn-glass)" stroke={foil} strokeWidth="5"/>
    <circle r="134" stroke={jade}/>
    <path d="M-135-21A137 137 0 0 1-58-124M-46-129L-31-133M135 21A137 137 0 0 1 58 124" stroke={paper} strokeWidth="3"/>
    <path stroke="none" fill={paper} d={repeat(199,i=>{
      const r=Math.sqrt(i)*9, x=Math.round(r*Math.sin(i*2.4)), y=Math.round(r*Math.cos(i*2.4));
      return Math.hypot(x+16,y-3)>73?dot(x,y,2+i%4):'';
    })}/>
    <circle cx="-16" cy="3" r="65" fill="#295758" stroke={jade} strokeDasharray="3 7"/>
    <path fill={foil} d="M-43-16C-48-42-16-41-9-28Q22-30 12-4Q37 20 7 23Q-4 52-25 32Q-54 42-45 16Q-71-5-43-16Z"/>
    <path transform="translate(-16 3)" d={ticks(27,20)} stroke={ink}/>
  </g>;
}

// Continue each plate’s linework at the head of the reading column.
const lines: Record<string,string> = {
  'plate-tectonics':'M0 14H14L32 12 40 6 45 8 50 6 58 12 76 14H92M18 17L34 15 39 12M51 12L56 15 72 17M20 21L35 19 44 14 54 19 70 21',
  light:'M0 14H12q5 -16 10 0t10 0t10 0t10 0t10 0t10 0H92',
  penicillin:'M0 14H34M58 14H92'+dot(46,14,12)+dot(46,14,7)+dot(46,14,2)+dot(37,13,1)+dot(51,6,1)+dot(50,23,1),
  antikythera:'M0 14H24M66 14H92M45 5V23M36 14H54M40 9L50 19M40 19L50 9'+dot(45,14,11)+dot(45,14,4)+dot(29,14,5)+dot(61,14,5),
  'cosmic-background':'M0 14H92M22 14a24 11 0 1 0 48 0a24 11 0 1 0-48 0M46 3Q23 14 46 25Q69 14 46 3V25',
};
export function DiscoveryRule({kind}:{kind:string}) {
  return <svg aria-hidden="true" width="92" height="28" style={{flex:1}} fill="none">
    <path stroke="#41757a" strokeWidth="1.35" d={lines[kind]}/>
    <line x1="92" y1="14" x2="100%" y2="14" stroke="#b39153"/>
  </svg>;
}

// The same edge is used on the surface, inside the loupe and in the reconstruction.
function SurvivingArc() {
  return <>
    <path d="M-95.2 71.4A119 119 0 0 1 95.2-71.4" stroke="#171510" strokeWidth="28"/>
    <path d="M-95.2 71.4A119 119 0 0 1 95.2-71.4" stroke={foil} strokeWidth="18" strokeLinecap="butt" strokeDasharray="7 7"/>
    <path d="M-84 63A105 105 0 0 1 84-63" stroke={paper} strokeWidth="3"/>
  </>;
}
const fragment="M137 84L188 52 269 41 322 60 354 47 398 73 425 136 401 164 416 211 362 282 281 290 242 313 182 287 124 239 116 198 136 152 112 122ZM458 64L498 85 540 158 511 196 463 179 448 120ZM434 237L477 221 503 266 456 290Z";
function Mechanism({phase}:{phase:number}) {
  return <>
    <path d={stars} fill={paper} stroke="none" opacity=".65"/>
    {phase===0 ? <>
      <path d={fragment} fill="url(#kn-bronze)" stroke="#573b2e" strokeWidth="7"/>
      <path d={fragment} fill="url(#kn-verdigris)" stroke="none"/>
      <g transform="translate(273 179)">
        <SurvivingArc/>
        <path d="M-51 47A69 69 0 0 1 59-36" strokeWidth="4"/>
        <path d="M-8-20L-41-95M-19 5L-95 28M17-7L94-28" strokeWidth="9" stroke={foil}/>
        <circle r="19" fill={ink} stroke={paper}/><circle r="5" fill={foil}/>
      </g>
      <path d="M333 67L406 87 428 106" stroke={ink} strokeWidth="6"/>
      <path d="M333 67L406 87 428 106" stroke={paper}/>
      <circle cx="305" cy="67" r="28" stroke={ink} strokeWidth="6"/>
      <circle cx="305" cy="67" r="28" stroke={paper}/>
      <circle cx="500" cy="162" r="97" fill="url(#kn-glass)" stroke={foil} strokeWidth="4"/>
      <g clipPath="url(#kn-loupe)">
        <g transform="translate(500 162) scale(3.25) translate(-305 -67) translate(273 179)">
          <SurvivingArc/>
        </g>
      </g>
    </> : <>
      {phase===1 && <path d={fragment} fill={jade} opacity=".19" stroke="none"/>}
      <g opacity={phase===1?1:.54}>
        <Gear x={273} y={179} r={119} teeth={53}/><Gear x={455} y={132} r={69} teeth={30}/>
      </g>
      {phase===1 ? <>
        <path d={fragment} stroke={paper} opacity=".48" strokeWidth="3"/>
        <path d="M273 34V151M273 207V322M130 179H245M301 179H415" stroke={paper} strokeDasharray="3 6"/>
      </> : <>
        <Gear x={432} y={261} r={58} teeth={26}/>
        <g transform="translate(273 179)">
          <SurvivingArc/>
          <g stroke={jade} strokeDasharray="7 6" strokeWidth="2.5">
            <circle r="147"/>
            <path d="M-5 7L110-92 4-7Z" fill={ink} fillOpacity=".75"/>
          </g>
          <path d={ticks(143,40)} stroke={jade} strokeWidth="1.5"/>
          <circle r="6" fill={paper}/>
        </g>
      </>}
    </>}
  </>;
}

export function DiscoveryArt({kind,phase}:{kind:string;phase:number}){
  switch(kind){
    case 'antikythera':return <Mechanism phase={phase}/>;
    case 'penicillin':return <>
      <g transform={phase===0?'translate(320 176)':'translate(168 176) scale(.9)'}><Culture/></g>
      {phase===0?<g className="kn-light-labels">
        <path d="M361 179L451 263H575M46 101H178L237 127" stroke={gold}/>
        <circle cx="237" cy="127" r="4" fill={gold}/>
        <path d="M339 169V187M339 178H382M382 169V187" stroke={ink} strokeWidth="7"/>
        <path d="M339 169V187M339 178H382M382 169V187" stroke={paper} strokeWidth="3"/>
        <circle cx="385" cy="178" r="3" fill={paper} stroke="none"/>
        <text x="46" y="89">Growth</text><text x="575" y="294" textAnchor="end">Clear ring</text>
      </g>:<>
        <path d="M300 176H391M376 165L391 176 376 187" strokeDasharray="4 6"/>
        {phase===1?<g transform="translate(407 55)" className="kn-light-labels">
          <path d="M6 6H179V244H6Z" fill={ink} stroke={jade}/>
          <path d="M0 0H145L173 28V237H0ZM145 0V28H173" fill="#132e36" stroke={foil} strokeWidth="3"/>
          <text x="17" y="35">Oxford</text><text x="17" y="64" style={{fill:gold}}>1940</text>
          <path d="M17 77H156M17 185H156M17 201H115M17 217H139" stroke={paper} opacity=".65" strokeWidth="3"/>
          <g stroke={jade} strokeWidth="3">
            <path d="M61 154C47 155 44 126 74 116Q93 108 112 121L149 144Q140 154 113 154ZM51 144C27 143 16 131 25 116Q31 108 44 111"/>
            <circle cx="107" cy="119" r="12" fill={ink}/><circle cx="128" cy="136" r="2" fill={paper}/>
          </g>
        </g>:<g transform="translate(431 78)">
          <path d="M8 32V52L-14 77V182Q-14 194-2 194H104Q116 194 116 182V77L94 52V32Z" fill="url(#kn-vial)" stroke={paper} strokeWidth="4"/>
          <path d="M0 0H102V32H0Z" fill={foil}/><path d="M8 40H94M8 48H94" stroke={jade}/>
          <path d="M-10 157H112V180Q112 189 102 189H0Q-10 189-10 180Z" fill={jade} fillOpacity=".6" stroke="none"/>
          <ellipse cx="51" cy="157" rx="60" ry="6" stroke={paper} strokeWidth="3" fill={jade}/>
          <path d="M6 89V143M6 168V174M97 82V105" stroke={paper} strokeWidth="5" opacity=".8"/>
          <path d="M-4 181Q51 190 106 181" stroke={foil} strokeWidth="6"/>
        </g>}
      </>}
    </>;
    case 'plate-tectonics':return <>
      <path d="M24 84H616V208L425 186 385 144 355 138 330 110 320 125 312 110 285 138 255 144 215 186 24 208Z" fill="url(#kn-depth)" stroke={jade}/>
      <path d="M24 208L215 186 255 144 285 138 312 110 320 125 330 110 355 138 385 144 425 186 616 208V303H24Z" fill={hatch} stroke={paper} strokeWidth="4"/>
      {phase>0&&<g strokeWidth="22" strokeLinecap="butt">
        <path d="M48 234L180 220 263 185 314 157M592 234L460 220 377 185 326 157" stroke={paper}/>
        <path d="M48 234L180 220 263 185 314 157M592 234L460 220 377 185 326 157" stroke={ink} strokeDasharray="25 16 39 23"/>
      </g>}
      {phase===1 && <g fill={ink} stroke={paper} strokeWidth="3">
        {[207,433].map(x=><g key={x} transform={`translate(${x} 209)`}>
          <path d="M0 0V42" stroke={ink} strokeWidth="7"/>
          <path d="M0 0V42"/>
          <circle r="5" fill={paper} stroke={ink}/>
          <path d="M0 31L12 43 0 55 -12 43Z"/>
        </g>)}
      </g>}
      {phase===2&&<><path d="M260 302L320 136 380 302" stroke={rust} fill={rust}/>
        <path d="M238 163L255 144 285 138 312 110 320 125 330 110 355 138 385 144 402 163"
          stroke="url(#kn-fresh-rock)" strokeWidth="10"/>
        <path d="M240 124H98L117 108M98 124L117 140M400 124H542L523 108M542 124L523 140" stroke={paper} strokeWidth="6"/></>}
      <path d="M26 74H614M26 69H614" stroke={jade}/>
      {phase===0&&<g className="kn-light-labels">
        <path d="M320 112V46H405" stroke={paper}/><text x="417" y="55">Ridge</text>
      </g>}
    </>;
    case 'light':return phase===2?<g className="kn-light-labels">
      <text x="82" y="61">Maximum electron kinetic energy</text>
      <path d="M92 85V258H568M82 99L92 85 102 99M553 248L568 258 553 268" stroke={paper} strokeWidth="3"/>
      <path d="M218 258L492 90" stroke={foil} strokeWidth="6"/>
      <path d="M218 92V282" strokeDasharray="4 8" stroke={jade}/>
      <circle cx="218" cy="258" r="8" fill={ink} stroke={paper} strokeWidth="4"/>
      <text x="218" y="309" textAnchor="middle">Threshold</text>
      <text x="568" y="309" textAnchor="end">Frequency</text>
    </g>:<Light energy={phase===0}/>;
    case 'cosmic-background':return <>
      <path d={stars} fill={paper} stroke="none" opacity=".72"/>
      {phase===0?<g>
        <g transform="translate(96 0)">
          <path d="M81 69L391 158 370 225 65 236Z" fill={hatch} stroke={paper} strokeWidth="4"/>
          <path d="M81 69L391 158 383 180 57 121Z" fill={foil}/><ellipse cx="72" cy="152" rx="25" ry="84" fill={ink} stroke={jade}/>
          <path d="M375 155L432 113 479 138 440 249 363 230ZM365 225L301 302H479L417 247M388 181H443" fill={ink} stroke={paper} strokeWidth="4"/>
        </g>
        <path d="M34 84Q91 141 21 201M82 97Q125 147 66 200M125 107Q159 151 111 196M166 116Q192 157 153 191" stroke={jade} strokeWidth="5" opacity=".8"/>
        <path d="M185 156L464 191" stroke={ink} strokeWidth="7"/>
        <path d="M185 156L464 191" stroke={jade} strokeDasharray="8 8" strokeWidth="4"/>
        <path d="M458 170L465 191 453 209M465 191H489" stroke={gold} strokeWidth="6"/>
        <circle cx="465" cy="191" r="7" fill={paper} stroke={ink}/>
      </g>:<g>
        <ellipse cx="320" cy="176" rx="270" ry="129" fill="#155671" filter={phase===2?'url(#kn-sky)':undefined} stroke="none"/>
        <ellipse cx="320" cy="176" rx="270" ry="129" stroke={paper}/>
        <path d={repeat(9,i=>`M320 47Q${-190+128*i} 176 320 305`)} stroke={paper} opacity=".32"/>
        <path d="M50 176H590M86 112H554M86 240H554" stroke={paper} opacity=".32"/>
      </g>}
    </>;
  }
}

// Keep the incident ray length, surface and emission point fixed. Only the
// number of cycles and the illustrative ray count change between panels.
function Light({energy=true}:{energy?:boolean}){
  const cycles=energy?6:3;
  const rays=energy?3:6;
  return <>
    <path d="M70 224H557L521 267H34Z" fill={foil}/><path d="M34 267H521L557 224V251L521 294H34Z" fill={hatch}/>
    <path d={repeat(rays,i=>{
      const y=90+104*i/(rays-1);
      const point=(t:number,offset=0)=>[72+262*t,(y+(224-y)*t+offset).toFixed(1)].join(' ');
      return 'M'+point(0)+repeat(cycles*2,k=>{
        const mid=(k+.5)/(cycles*2);
        return 'Q'+point(mid,(k%2?1:-1)*18*(1-mid))+' '+point((k+1)/(cycles*2));
      });
    })} stroke={jade} strokeWidth="3.5"/>
    <circle cx="334" cy="224" r="7" fill={paper} stroke={ink} strokeWidth="3"/>
    {energy&&<><path d="M339 219L512 63" strokeDasharray="6 8" stroke={paper} strokeWidth="4"/><circle cx="521" cy="55" r="14" fill={paper}/></>}
  </>;
}

function Book(){
  return <g transform="translate(320 190)">
    <path d="M-208-80L-21-60H21L208-80V99L16 118H-16L-208 99Z" stroke={foil} fill={ink} strokeWidth="6"/>
    <path d="M-190-96Q-90-118 0-62Q90-118 190-96V77Q90 63 0 110Q-90 63-190 77Z" fill="url(#kn-leaf)" stroke={foil} strokeWidth="7"/>
    <path d="M-190 84Q-90 70-8 112M190 84Q90 70 8 112M-190 90Q-90 76-18 115M190 90Q90 76 18 115" stroke={gold}/>
    <path d="M0-62V110" stroke={rust} strokeWidth="4"/>
    <path d={repeat(8,i=>`M-160 ${i*15-67}q74 -5 133 25M160 ${i*15-67}q-74 -5 -133 25`)} stroke={ink} opacity=".76"/>
  </g>;
}

// Adjacent sections share endpoints and tangents. Paint each new fold over
// the previous one so the shadow falls on the strand underneath the crossing.
function ProteinRibbon(){
  const folds=[
    'M42 244C116 244 167 62 264 62C362 62 345 269 223 269',
    'M223 269C59 269 47 151 193 151H457',
    'M457 151C607 151 568 269 449 269C319 269 309 62 405 62',
    'M405 62C512 62 522 236 592 236',
  ];
  return <g strokeLinecap="butt">
    {folds.map(d=><g key={d}>
      <path d={d} stroke="#020e17" strokeWidth="35" opacity=".7" transform="translate(0 4)"/>
      <path d={d} stroke="#985530" strokeWidth="28"/>
      <path d={d} stroke={foil} strokeWidth="23"/>
      <path d={d} stroke={paper} strokeWidth="4" transform="translate(0 -6)" opacity=".87"/>
      <path d={d} stroke={ink} strokeWidth="3" strokeDasharray="2 11" opacity=".6"/>
    </g>)}
    <path d="M42 244h1M592 236h1" stroke={jade} strokeLinecap="round" strokeWidth="16"/>
  </g>;
}

export function AwardArt({kind}:{kind:string}){
  switch (kind) {
    case 'gravitational-waves-award':return <>
      <path d={stars} stroke="none" fill={paper}/>
      <path d={repeat(21,i=>`M-8 ${i*16+32}Q112 ${i*12-63} 185 ${i*14+25}T381 ${i*15+21}T660 ${i*14+20}`)} stroke={jade} strokeWidth="1" opacity=".35"/>
      <g transform="translate(246 174) rotate(-21)">
        <ellipse rx="177" ry="98" strokeDasharray="3 7" stroke={paper}/>
        {[[-78,0,74],[95,0,45]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(27)`}>
          <circle r={r+13} stroke={rust} strokeWidth="6" opacity=".58"/>
          <circle r={r+7} stroke={foil} strokeWidth="9"/>
          <circle r={r} fill="#030d16" stroke={paper} strokeWidth="3"/>
          <path d={repeat(5,i=>`M${-1.6*r} 0q${1.6*r} ${r*(.21+i*.08)} ${3.2*r} 0`)} stroke={foil}/>
        </g>)}
      </g>
      <path d="M14 264C90 207 129 302 184 262S241 206 272 242S307 264 323 217S343 199 354 222S371 241 383 191S402 137 411 197S429 252 437 162S449 111 457 166S468 283 475 143S483 43 490 146S500 253 506 141S516 62 522 147S531 182 538 146S545 123 551 146S565 130 573 145H626" stroke={paper} strokeWidth="4"/>
    </>;
    case 'quantum-entanglement-award':return <>
      <path d={stars} fill={paper} stroke="none"/>
      {[151,489].map(x=><g key={x} transform={`translate(${x} 175) rotate(${x===151?28:-13})`}>
        <circle r="107" stroke={foil} strokeWidth="5" fill={ink}/><path d={ticks(99,60)}/>
        <circle r="72" stroke={jade}/><path d="M0-73V73M-20-66V66M20-66V66M-40-56V56M40-56V56" stroke={jade} strokeWidth="5"/>
      </g>)}
      <path d="M320 176H151M320 176H489" stroke={paper} strokeDasharray="4 7" strokeWidth="4"/>
      <path d="M320 138L349 176 320 214 291 176Z" fill={foil}/>
    </>;
    case 'light-award':return <Light/>;
    case 'radium-award':return <>
      <path d="M43 265L102 163 158 189 220 134 257 224 222 270ZM43 265L158 189 222 270M158 189L163 270M220 134L192 227" fill={hatch} stroke={foil} strokeWidth="4"/>
      <path d="M296 56H368M303 56V142L229 274Q223 297 243 297H421Q439 297 435 274L361 142V56" fill={ink} stroke={paper} strokeWidth="5"/>
      <path d="M254 262L290 195H374L420 275H245Z" fill={foil}/>
      <path d="M322 78V153L272 240" stroke={jade} strokeWidth="5"/>
      <g transform="translate(500 126)"><path d={ticks(94,50)}/><path d={ticks(69,24)} stroke={paper}/><circle r="20" fill={foil}/></g>
    </>;
    case 'penicillin-award':return <><g transform="translate(266 176)"><Culture/></g>
      <path d="M386 250L486 151V78M429 250H535M467 78H506M431 250L440 262H527L536 250M478 182L509 151V124" stroke={foil} strokeWidth="6"/>
    </>;
    case 'lithium-battery-award':return <>
      <path d="M155 124V54H286L298 38 321 70 343 38 354 54H484V124" stroke={paper} strokeWidth="5"/>
      {[0,1].map(side=><g key={side} transform={side?'translate(640 0) scale(-1 1)':undefined}>
        {Array.from({length:7},(_,i)=><g key={i} transform={`translate(0 ${i*24})`}>
          <path d="M68 121L187 88 230 105 115 141Z" fill={side?'#56402e':ink} stroke={foil} strokeWidth="4"/>
          <path d="M117 140L228 106" stroke={side?paper:jade} strokeDasharray={side?'1 12':'22 6'} strokeWidth="6"/>
        </g>)}
      </g>)}
      <rect x="310" y="88" width="20" height="173" rx="4" fill={paper} opacity=".58" stroke="none"/>
      <path d="M320 94V258" stroke={ink} strokeWidth="5" strokeDasharray="2 13"/>
      {[[268,116],[368,138],[279,180],[369,222],[257,243],[255,302]].map(([x,y])=>
        <g key={y} transform={`translate(${x} ${y})`}>
          <circle r="12" fill={jade} stroke={paper}/><path d="M-5 0H5M0-5V5" stroke={ink} strokeWidth="3"/>
        </g>)}
      <g className="kn-light-labels"><text x="278" y="310">Li⁺ ion</text></g>
    </>;
    case 'mrna-award':return <g transform="translate(309 176)">
      <circle r="144" fill={ink} stroke={foil} strokeWidth="8"/>
      <circle r="128" stroke={jade} strokeDasharray="1 13" strokeWidth="8"/>
      <path d="M-225 40Q-164-114-100 25T-5 0T90-3T214-68" stroke={foil} strokeWidth="9"/>
      <path d="M-186-12l-14-32M-151-27l6-41M-116-8l21-18M-82 58l-23 14M-43 75l16 23M-22 49l27 12M8-45l-23-16M34-77v-29M68-59l27-16M112 28l-22 27M157 23l22 23M193-26l31 9" stroke={paper} strokeWidth="6"/>
    </g>;
    case 'crispr-award':return <g transform="rotate(-17 320 176)">
      <path d="M206 147Q212 40 347 65T436 191Q426 304 313 271T206 147" fill={hatch} stroke={jade} strokeWidth="4"/>
      <path d={repeat(27,i=>`M${63+i*20} ${Math.round(176-31*Math.cos(i*.48))}V${Math.round(176+31*Math.cos(i*.48))}`)} stroke={jade} strokeWidth="4"/>
      <path d="M40 145Q76 145 105 176T170 207T235 176T300 145M353 170Q390 215 430 204T495 170T575 152M40 207Q76 207 105 176T170 145T235 176T300 207M353 182Q390 137 430 148T495 182T575 200" stroke={foil} strokeWidth="8"/>
      <path d="M310 146L347 206M310 206L347 146" stroke={paper} strokeWidth="7"/>
    </g>;
    case 'protein-structure-award':return <ProteinRibbon/>;
    case 'morrison-award':return <>
      <g transform="translate(48 46) scale(.85)"><Book/></g>
      {[
        'M48 54C137 175 230-6 312 136Q325 159 320 220',
        'M68 48C153 142 234-6 313 136Q326 162 320 220',
        'M129 56C195 21 232 139 293 131Q328 130 320 220',
        'M269 39C237 106 341 86 320 220',
        'M378 36C306 60 372 115 320 173V220',
        'M478 45C476 131 335 37 320 172V220',
        'M546 58C478 60 482 115 399 100Q320 91 320 220',
        'M594 73C519 50 484 123 420 110Q320 91 320 220',
      ].map((d,i)=><path key={d} d={d} stroke={[paper,gold,rust,jade][i%4]} strokeWidth={[2,5,3,6,3,4,2,5][i]}/>)}
      <path d="M320 177V266" stroke="#8b422a" strokeWidth="4"/>
    </>;
    case 'han-kang-award':return <>
      <circle cx="335" cy="158" r="177" fill="url(#kn-winter)" stroke="none"/>
      <circle cx="337" cy="153" r="114" fill={gold} fillOpacity=".32" stroke={gold} strokeOpacity=".42"/>
      <path d="M227 132A111 111 0 0 1 446 143Q340 103 227 132Z" stroke="none" fill={paper} opacity=".59"/>
      <path d="M226 157Q306 111 446 161A111 111 0 0 1 226 157Z" fill={rust} stroke="none" opacity=".32"/>
      <path d={stars} fill={paper} stroke="none" opacity=".55"/>
      <path d="M136 330Q255 228 290 172L355 34M250 222L163 139 117 53M209 179L210 74M283 181L444 122 547 50M422 130L439 44M186 286L341 231 530 222M341 231L400 178" stroke={ink} strokeWidth="9" opacity=".43"/>
      <path d="M135 326Q254 228 289 170L355 34M249 219L162 136 117 53M208 177L210 74M282 178L443 120 547 50M421 128L439 44M185 283L340 228 530 222M340 228L400 178" stroke={paper} strokeWidth="3" opacity=".37"/>
      <path d="M473 328L394 227 339 179 296 95 222 48 301 90 348 170 405 217 498 328Z" fill={ink} stroke={ink}/>
      <path d="M343 174L357 107 384 65M357 110L341 72M399 222L303 204 265 176M303 204L271 216M300 94L276 42" stroke={ink} strokeWidth="5"/>
      <path d="M472 325L393 227 338 179 295 95 222 48M397 221L302 202 264 174M344 169L355 106" stroke={paper} strokeWidth="3"/>
    </>;
    case 'ernaux-award':return <>
      {[-13,-2,12].map((a,i)=><g key={a} transform={`translate(${163+i*151} 171) rotate(${a})`}>
        <path d="M-97-95H89V133H-97Z" fill={ink} opacity=".56" stroke="none"/>
        <path d="M-90-104H90V123H-90Z" fill={['#daa974','#fff0ce','#cdd4ce'][i]} stroke={foil} strokeWidth="3"/>
        <path d="M-79-91H79V86H-79Z" fill={['#70503b','#c38160','#36535a'][i]} stroke={ink}/>
        {i===0?<g stroke="#efc593">
          <path d="M-60-66H36V43H-60Z" fill="#d4a574"/>
          <path d="M-60 30L-25-13-8 2 14-25 36 2V43H-60Z" fill="#936446"/>
          <path d="M-12-65V44M-60-19H36M-72 48H46" stroke={ink} strokeWidth="7"/>
          <path d="M-74 52L-24 85H57L18 52Z" fill={paper} opacity=".37"/>
        </g>:i===1?<g stroke={paper} strokeWidth="4">
          <path d="M-78 13H78V84H-78Z" fill="#69463a" stroke="none"/>
          <ellipse cx="-11" cy="42" rx="57" ry="13" fill={ink}/>
          <path d="M15 0C55-16 58 27 15 19M-45-12Q-44 37-28 39H7Q21 28 22-12Z" fill="#e8c996"/>
          <ellipse cx="-12" cy="-12" rx="34" ry="10" fill="#543832"/>
          <path d="M-21-34Q-32-47-23-59M-5-31Q-12-45-4-50" opacity=".72"/>
        </g>:<g stroke="#d4e2d9">
          <path d="M-78-11L-36-30V17L-5 4V-34L53-52V10L78-3V84H-78Z" fill="#142f39" stroke="none"/>
          <path d="M17 8V-16M31 3V-20M45-3V-25" strokeWidth="6" opacity=".61"/>
          <path d="M-77 78L77 22M-23 57V-55H-3" strokeWidth="5"/>
          <path d="M-13-55H12L8-40H-9Z" fill={paper}/>
          <path d="M-70 28V49M-59 25V46M-48 22V43" strokeWidth="4"/>
        </g>}
      </g>)}
    </>;
    case 'education-award':return <>
      <path d="M171 265V38H472V265M207 265V72H435V265" fill={hatch} stroke={foil} strokeWidth="8"/>
      <path d="M208 72L324 107V282L208 256Z" fill={ink}/>
      <g transform="translate(83 74) scale(.74)"><Book/></g>
    </>;
    case 'hidankyo-award':return <>
      <path d="M82 237L230 182 105 46 280 108 354 53 481 165 581 65 477 230 290 288Z" fill={foil} stroke={paper} strokeWidth="3"/>
      <path d="M86 237L269 214 105 46 326 197 354 53 430 222 581 65M326 197L290 288 269 214M290 288L430 222" stroke={ink} strokeWidth="4"/>
    </>;
    case 'ican-award':return <>
      <path d="M209 62H438V286H209Z" stroke={foil} strokeWidth="6" fill={paper}/>
      <path d="M241 99H404M241 126H374M241 149H404M241 172H404M241 195H352M242 250Q272 189 256 248T300 229T358 239" stroke={ink} strokeWidth="5"/>
      <g transform="translate(431 241)"><circle r="48" fill={ink} stroke={foil} strokeWidth="6"/><circle r="34"/><path d="M-29 29L29-29" stroke={rust} strokeWidth="6"/></g>
      <path d="M204 174L135 89 75 158 135 241ZM75 158L204 174M438 134L516 64 571 159 503 219Z" stroke={jade} strokeWidth="4"/>
      <path d="M135 89h1M75 158h1M135 241h1M516 64h1M571 159h1M503 219h1" stroke={paper} strokeWidth="18"/>
    </>;
    case 'goldin-award':return <>
      <path d={repeat(12,i=>`M${71+i*44} 70V277M60 ${63+i*20}H579`)} stroke={jade} opacity=".5"/>
      <path d={repeat(10,i=>`M61 ${68+i*6}C215 ${117+i*7} 177 262 306 262S462 ${60+i*6} 580 ${48+i*7}`)} stroke={foil} strokeWidth="3"/>
    </>;
    case 'institutions-award':return <>
      <path d="M62 122L320 37 578 122ZM91 134H549M99 290H541M76 305H564" fill={hatch} stroke={foil} strokeWidth="6"/>
      <path d={repeat(6,i=>`M${113+i*75} 148h46l-8 11v103l8 15h-46l8-15V159Z`)} fill={foil} stroke={paper}/>
      <circle cx="320" cy="89" r="20" fill={foil}/>
    </>;
    case 'field-experiment-award':return <>
      <path d="M320 80V130H178V173M320 130H462V173" stroke={paper} strokeWidth="4"/>
      <circle cx="320" cy="76" r="31" fill={foil}/>
      {[178,462].map((x,i)=><g key={x} transform={`translate(${x} 219)`}>
        <path d="M-113-43H113V43H-113Z" fill={hatch} stroke={foil}/>
        <path d={repeat(10,j=>dot((j%5-2)*36,j<5?-16:16,10))} fill={i?rust:jade} stroke={paper}/>
      </g>)}
    </>;
  }
}
