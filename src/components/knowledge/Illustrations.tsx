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

export function DiscoveryArt({kind,phase}:{kind:string;phase:number}){
  switch(kind){
    case 'antikythera':return <>
      <path d={stars} fill={paper} stroke="none" opacity=".8"/>
      {phase<2&&<path d="M137 84L188 52 269 41 322 60 354 47 398 73 425 136 401 164 416 211 362 282 281 290 242 313 182 287 124 239 116 198 136 152 112 122ZM458 64L498 85 540 158 511 196 463 179 448 120ZM434 237L477 221 503 266 456 290Z" fill="url(#kn-bronze)" stroke="#573b2e" strokeWidth="7"/>}
      {phase===0?<g transform="translate(273 179)">
        <path d="M-133-61L-50-114 8-74 71-109 112-68 93 14 56 84 18 73-53 113-148 40Z" fill="url(#kn-verdigris)" stroke="none"/>
        <path d="M-90 79A119 119 0 0 1 96-72" stroke="#1e1c11" strokeWidth="31"/>
        <path d="M-90 79A119 119 0 0 1 96-72" stroke={foil} strokeWidth="18" strokeLinecap="butt" strokeDasharray="7 7"/>
        <path d="M-80 68A105 105 0 0 1 87-59M-51 47A69 69 0 0 1 59-36" strokeWidth="4"/>
        <circle r="19" fill={ink}/><path d="M-8-20L-41-95M-19 5L-95 28M17-7L94-28" strokeWidth="9" stroke={foil}/>
      </g>:<>
        <Gear x={245} y={176} r={121} teeth={44}/><Gear x={428} y={130} r={69} teeth={25}/>
        {phase===1?<path d="M316 32V322M303 48H329M303 306H329" stroke={paper} strokeWidth="5"/>:<>
          <Gear x={404} y={265} r={61} teeth={22}/>
          <g transform="translate(245 176)">
            <circle r="151" stroke={jade}/><path d={ticks(148,100)} stroke={paper}/>
            <path d="M-8 6L120-86 1-9Z" fill={paper}/><circle cx="-79" cy="87" r="12" fill={jade}/>
          </g>
        </>}
      </>}
    </>;
    case 'penicillin':return <>
      <g transform={phase===0?'translate(320 176)':'translate(168 176) scale(.9)'}><Culture/></g>
      {phase===0?<g className="kn-light-labels">
        <path d="M353 206L451 263H575M46 101H178L237 127" stroke={gold}/>
        <circle cx="353" cy="206" r="4" fill={gold}/><circle cx="237" cy="127" r="4" fill={gold}/>
        <text x="46" y="89">Growth</text><text x="575" y="294" textAnchor="end">Clear ring</text>
      </g>:<>
        <path d="M300 176H391M376 165L391 176 376 187" strokeDasharray="4 6"/>
        {phase===1?<g transform="translate(406 56)">
          <path d="M0 0H150V232H0ZM13 14H137V218H13Z" fill={ink} stroke={foil}/>
          <path d="M33 55H117M33 69H99M33 149H117M33 164H99M33 179H114" stroke={paper} strokeWidth="4"/>
          <path d="M30 116H50L62 93 76 132 96 105 120 105" stroke={jade} strokeWidth="4"/>
        </g>:<g transform="translate(431 78)">
          <path d="M8 32V52L-14 77V182Q-14 194-2 194H104Q116 194 116 182V77L94 52V32Z" fill={ink} stroke={paper} strokeWidth="4"/>
          <path d="M0 0H102V32H0ZM-11 162H113V185H-11Z" fill={foil}/><path d="M-8 82H109V137H-8Z" fill={hatch}/>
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
    case 'light':return phase===2?<g transform="translate(118 42)">
      <path d="M0 0V229H425M-10 14L0 0 10 14M410 219L425 229 410 239" stroke={paper} strokeWidth="3"/>
      <path d="M119 229L387 15" stroke={foil} strokeWidth="6"/>
      <path d="M119 228V16M119 228V248" strokeDasharray="4 8" stroke={jade}/>
      <text x="120" y="273" textAnchor="middle" style={{fontSize:21}}>Threshold</text>
      <text x="415" y="264" textAnchor="end" style={{fontSize:21}}>Frequency</text>
      <text x="12" y="18" style={{fontSize:21}}>Energy</text>
    </g>:<Light energy={phase===0}/>;
    case 'cosmic-background':return <>
      <path d={stars} fill={paper} stroke="none"/>
      {phase===0?<g>
        <path d="M81 69L391 158 370 225 65 236Z" fill={hatch} stroke={paper} strokeWidth="4"/>
        <path d="M81 69L391 158 383 180 57 121Z" fill={foil}/><ellipse cx="72" cy="152" rx="25" ry="84" fill={ink} stroke={jade}/>
        <path d="M375 155L432 113 479 138 440 249 363 230ZM365 225L301 302H479L417 247M388 181H443" fill={ink} stroke={paper} strokeWidth="4"/>
        <path d="M383 40V119M419 40V104M455 40V106" stroke={gold} strokeDasharray="5 7" strokeWidth="4"/>
      </g>:<g>
        <ellipse cx="320" cy="176" rx="270" ry="129" fill="#155671" stroke={paper}/>
        {phase===2&&[jade,rust,paper].map((color,j)=><path key={color} fill={color} stroke="none" opacity=".84" d={repeat(70,i=>{
          const a=3*i+j,r=Math.sqrt(a);
          return dot(Math.round(320+17*r*Math.cos(a*2.4)),Math.round(176+8*r*Math.sin(a*2.4)),4+a%9);
        })}/>)}
        <path d={repeat(9,i=>`M320 47Q${-190+128*i} 176 320 305`)} stroke={paper} opacity=".36"/>
        <path d="M50 176H590M86 112H554M86 240H554" stroke={paper} opacity=".36"/>
      </g>}
    </>;
  }
}

function Light({energy=true}:{energy?:boolean}){
  return <>
    <path d="M70 224H557L521 267H34Z" fill={foil}/><path d="M34 267H521L557 224V251L521 294H34Z" fill={hatch}/>
    <path d={repeat(energy?3:6,i=>`M${91+40*i} 88q27 -19 30 17t30 17t30 17t30 17t30 17t30 17t30 17t30 17`)} stroke={jade} strokeWidth="4"/>
    {energy&&<><path d="M334 224L512 63" strokeDasharray="6 8" stroke={paper} strokeWidth="4"/><circle cx="521" cy="55" r="14" fill={paper}/></>}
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
      <path d="M166 117V54H286L298 38 321 70 343 38 354 54H474V117" stroke={paper} strokeWidth="5"/>
      <path d={repeat(7,i=>`M76 ${134+i*25}l127 -40 48 16 -125 44ZM389 ${134+i*25}l127 -40 48 16 -125 44Z`)} fill={ink} stroke={foil} strokeWidth="5"/>
      <path d={repeat(7,i=>dot(274+(i*67%94),119+i*26,9))} fill={jade} stroke={paper}/>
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
    case 'protein-structure-award':return <>
      <path d="M-2 244C185 243 106 42 271 43S410 269 243 269S73 119 319 118S599 219 435 289S316 30 443 66S471 250 644 129" stroke={foil} strokeWidth="24"/>
      <path d="M97 104C122 221 207 130 264 195S353 259 366 165S453 223 501 243" stroke={jade} strokeWidth="15"/>
      <path d="M-2 244C185 243 106 42 271 43S410 269 243 269S73 119 319 118S599 219 435 289S316 30 443 66S471 250 644 129" stroke={paper} strokeDasharray="2 12" strokeWidth="5"/>
    </>;
    case 'morrison-award':return <><Book/><path d={repeat(8,i=>`M315 248Q452 ${i*14+71} 370 ${i*9+49}T280 ${i*12+84}T221 ${i*8+62}T165 36`)} stroke={rust} strokeWidth="3"/></>;
    case 'han-kang-award':return <>
      <circle cx="343" cy="156" r="121" fill={foil} stroke={paper}/>
      <path d={stars} fill={paper} stroke="none"/>
      <path d="M187 360Q282 224 309 157L370 31M282 214L182 147 116 42M240 186L244 62M297 180L456 118 552 53M421 130L441 31M223 312L362 228 530 220M361 228L414 175" stroke={ink} strokeWidth="12"/>
      <path d="M190 352Q288 224 309 157L370 31M282 214L182 147 116 42M240 186L244 62M297 180L456 118 552 53M421 130L441 31M223 312L362 228 530 220M361 228L414 175" stroke={paper} strokeWidth="4"/>
    </>;
    case 'ernaux-award':return <>
      {[-16,0,13].map((a,i)=><g key={a} transform={`translate(${175+i*140} 172) rotate(${a})`}>
        <path d="M-90-104H90V123H-90Z" fill={paper} stroke={foil} strokeWidth="4"/>
        <path d="M-79-91H79V86H-79Z" fill={ink}/>
        <circle r="38" cy="-20" fill={i===1?rust:jade}/>
        <path d="M-77 26L-42 7 21 42 79-8V83H-77Z" fill={hatch}/>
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
