import "server-only";
import type { ReactNode } from "react";
import "./study-plates.css";

// Every drawing has an adjacent textual equivalent with the underlying figures.
function Plate({id, tone, children}: {id: string; tone: string; children: ReactNode}) {
  return <svg className="study-plate" viewBox="0 0 600 236" aria-hidden="true" color={tone} textAnchor="middle">
    <defs>
      <radialGradient id={id+"-light"}>
        <stop stopColor={tone} stopOpacity=".17"/><stop offset="1" stopColor={tone} stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={id+"-alloy"} x2=".85" y2="1">
        {["#fffde6",tone,"#ffffff",tone,"#142533",tone].map((c,i)=><stop key={i} stopColor={c} offset={i/5}/>)}
      </linearGradient>
      <pattern id={id+"-grid"} width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M0 20V0H20" stroke={tone} strokeOpacity=".13" fill="none"/>
      </pattern>
    </defs>
    <rect width="600" height="236" fill="#071519"/>
    <rect width="600" height="236" fill={`url(#${id}-light)`}/>
    <rect width="600" height="236" fill={`url(#${id}-grid)`}/>
    <g stroke="currentColor" strokeWidth="1.5" fill="none">
      <path d="M10 30V10H30M570 10H590V30M590 206V226H570M30 226H10V206" opacity=".65"/>
      {children}
    </g>
  </svg>;
}

// The path endpoint is the tip, so the same open arrow can follow every route.
function Arrow({x,y,angle=0}: {x:number; y:number; angle?:number}) {
  return <path transform={`translate(${x} ${y}) rotate(${angle})`} d="M-13-8L0 0L-13 8" strokeWidth="3"/>;
}

export function CheckoutGears() {
  return <Plate id="gear" tone="#f1b66f">
    <defs>
      <g id="gear-wheel" fill="url(#gear-alloy)">
        <circle r="76" strokeDasharray="1 5" strokeWidth="5" fill="none" opacity=".55"/>
        <circle r="57" strokeWidth="2"/>
        <circle r="47" fill="#152025"/>
        <circle r="42" fill="none" opacity=".6"/>
        {Array.from({length:16},(_,i)=><path key={i} transform={`rotate(${22.5*i})`} d="M-8-56L-6-66H6L8-56" />)}
        {[0,60,120].map(a=><path key={a} transform={`rotate(${a})`} d="M-5-47H5V47H-5Z"/>)}
        <circle r="22"/><circle r="14" fill="#111a1f"/><circle r="7"/>
      </g>
      <path id="receipt" d="M-26-26H26V27L15 21L5 27L-5 21L-15 27L-26 21Z" strokeWidth="2" fill="#112027"/>
    </defs>
    <path d="M30 82H135L174 108H443L471 82H565M30 166H135L174 136H443L471 166H565" strokeDasharray="6 5" strokeWidth="2"/>
    <g transform="translate(234 118)"><g className="turn-cog"><use href="#gear-wheel"/></g></g>
    <g transform="translate(357 118)rotate(11.25)"><g className="turn-cog opposite"><use href="#gear-wheel"/></g></g>
    <text x="87" y="65">First</text><text x="87" y="149">Retry</text>
    <Arrow x={149} y={91} angle={34}/><Arrow x={149} y={155} angle={-38}/>
    <use href="#receipt" x="515" y="80"/><text x="515" y="87">A</text>
    <use href="#receipt" x="515" y="163"/>
    <text x="515" y="170" className="gear-question">?</text>
    <text x="515" y="170" className="gear-reuse">A</text>
    <text x="515" y="170" className="plate-alt" style={{fill:"#ffac91"}}>B</text>
  </Plate>;
}

export function ClaimPath() {
  return <Plate id="claim" tone="#91e0bb">
    <defs>
      <path id="claim-tube" d="M126 92H230L250 76H349L370 92H473" />
      <path id="claim-back" d="M298 123V175Q298 194 275 194H111Q78 194 78 160V142"/>
    </defs>
    <use href="#claim-tube" stroke="#467864" strokeWidth="13"/>
    <use href="#claim-tube" strokeWidth="3"/>
    <use href="#claim-back" strokeWidth="3" strokeDasharray="10 6" className="ack-track"/>
    <Arrow x={209} y={92}/><Arrow x={78} y={142} angle={-90}/>
    <g strokeWidth="2" fill="#122e2f">
      <path d="M38 69H120V127H38ZM38 69L79 99L120 69M43 64V59H115V64M51 53H107"/>
      <circle cx="300" cy="91" r="48"/><circle cx="300" cy="91" r="41" strokeDasharray="2 3"/>
      <path d="M473 65V121A48 13 0 0 0 569 121V65" fill="url(#claim-alloy)"/>
      <ellipse cx="521" cy="65" rx="48" ry="13"/><path d="M473 84a48 13 0 0 0 96 0M473 102a48 13 0 0 0 96 0" stroke="#102e2f" fill="none"/>
    </g>
    <path d="M261 93H282L292 70L305 113L316 88H339" strokeWidth="4"/>
    <text x="79" y="41">Queue</text><text x="300" y="32">Worker</text><text x="521" y="41">1 record</text>
    <g className="claim-success"><path d="M180 193l10 9 19-21" strokeWidth="6"/><text x="437" y="199">Ack sent</text></g>
    <g className="claim-loss"><path d="M182 181l24 24m0-24-24 24" stroke="#ffb595" strokeWidth="6"/><text x="437" y="199">Ack lost</text></g>
    <g className="claim-conflict"><path d="M416 73v38m10-38v38" stroke="#ffb595" strokeWidth="6"/><text x="437" y="199">Ack withheld</text></g>
  </Plate>;
}

export function SettlementBridge({cash, shares}: {cash: string; shares: string}) {
  return <Plate id="bridge" tone="#8fd8d6">
    <defs>
      <g id="bridge-bank">
        <path d="M12 148H300V160Q190 159 167 203H130Q105 154 12 164Z" fill="url(#bridge-alloy)"/>
        <path d="M133 182V76L146 46L159 76V182Z" fill="#284657" strokeWidth="2"/>
        <path d="M146 47L26 148M146 47Q205 135 300 138M146 47V195M133 76H159M133 91H159"/>
        {[0,1,2,3,4].map(i=><path key={i} d={`M${43+i*18} ${134-i*15}V148 M${170+i*25} ${78+22*i-2*i*i}V148`}/>)}
        <path d="M10 208H270M54 214H152M176 219H285" opacity=".5"/>
      </g>
    </defs>
    <use href="#bridge-bank"/><use href="#bridge-bank" transform="translate(600)scale(-1 1)"/>
    <text x="77" y="41">Buyer</text><text x="523" y="41">Seller</text>
    <g className="plate-base"><text x="300" y="41">{cash}</text><g stroke="#ffda91"><path d="M184 66H416" strokeWidth="3"/><Arrow x={416} y={66}/></g></g>
    <g className="plate-alt"><text x="300" y="41">{shares}</text><path d="M416 66H184" strokeWidth="3"/><Arrow x={184} y={66} angle={180}/></g>
    <circle cx="300" cy="152" r="27" fill="#08272c" strokeWidth="2"/>
    <path d="M287 151l9 10 17-19" strokeWidth="5"/>
  </Plate>;
}

export function CitationCrystal({counts, total}: {counts: [number,number]; total:number}) {
  return <Plate id="prism" tone="#c8bcff">
    <defs>
      <g id="facet" fill="url(#prism-alloy)">
        <path d="M0-92L17-57L13-26L0-14L-13-26L-17-57Z"/>
        <path fill="#645696" d="M0-92L17-57L0-14Z"/>
        <path d="M-17-57H17L0-26Z" fill="#ddf4ff"/>
      </g>
    </defs>
    <g transform="translate(170 118)">
      <circle r="102" strokeDasharray="1 4" strokeWidth="6"/>
      <g className="facet-frames">
        {Array.from({length:total},(_,i)=>i>=counts[1] &&
          <path key={i} transform={`rotate(${360*i/total})`} d="M0-92L17-57L13-26L0-14L-13-26L-17-57Z"/>)}
      </g>
      {Array.from({length:total},(_,i)=><use href="#facet" key={i} transform={`rotate(${360*i/total})`}
        className={i>=counts[1]?"dim-facet":undefined}/>)}
    </g>
    <path d="M280 118H553" opacity=".45"/>
    <text x="420" y="93" className="plate-base" fontSize="50">{counts[0]} / {total}</text>
    <text x="420" y="93" className="plate-alt" fontSize="50">{counts[1]} / {total}</text>
    <text x="420" y="157">Supported</text><text x="420" y="185">diagnoses</text>
  </Plate>;
}
