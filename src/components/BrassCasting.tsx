"use client";

import {useState} from "react";

// Orthographic views of parallel cross sections of the same three cast letters.
// In a 496-unit viewBox the 36-unit extrusion steps are sub-pixel at display size.
const profile = [
  "M 138 153 H 48 C 49 197 89 218 133 181 L 140 188 C 112 238 12 238 12 152 C 12 65 139 54 138 153 Z",
  "M 48 140 H 103 C 103 83 51 84 48 140 Z",
  "M 137 219 V 210 Q 154 208 161 191 L 233 14 H 249 L 321 192 Q 327 208 346 210 V 219 H 252 V 210 Q 287 208 277 185 L 265 153 H 192 L 181 183 Q 172 207 205 210 V 219 Z",
  "M 198 139 H 259 L 229 61 Z",
  "M 355 219 V 210 Q 380 209 380 192 V 44 Q 380 26 355 25 V 16 H 446 V 25 Q 421 26 421 44 V 192 Q 421 209 446 210 V 219 Z"
].join(" ");
const clamp = (n:number) => Math.max(-46, Math.min(46, Math.round(n)));
const layers = Array.from({length:36}, (_, i) => i - 18);
const brass = ["#643618","#e1a465","#ffe6bc","#cb8540","#814828","#edba7c","#ffedcb","#b8723d"];

export default function BrassCasting(){
  const [yaw, turn] = useState(-22);
  const angle = yaw * Math.PI / 180;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const x = (depth:number) => (depth * sin).toFixed(3);
  const y = (depth:number) => (depth * cos * .13).toFixed(3);
  const transforms = (depth:number) => `translate(${x(depth)} ${y(depth)})`;
  const keys:Record<string,number> = {
    ArrowRight:yaw+2, ArrowLeft:yaw-2, ArrowUp:yaw+2, ArrowDown:yaw-2,
    Home:-46, End:46, PageUp:yaw+10, PageDown:yaw-10
  };
  return <div id="casting" className="casting" role="slider" aria-label="Rotate the eAI lettering"
    tabIndex={0} aria-valuemin={-46} aria-valuemax={46} aria-valuenow={yaw}
    aria-valuetext={yaw ? Math.abs(yaw)+" degrees "+(yaw<0?"left":"right") : "Front view"}
    onKeyDown={event=>{
      if(Object.hasOwn(keys,event.key)){
        event.preventDefault();
        turn(clamp(keys[event.key]));
      }
    }}
    onPointerDown={event=>{
      if(!event.isPrimary || event.button!==0)return;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.origin=String(event.clientX);
      event.currentTarget.dataset.angle=String(yaw);
    }}
    onPointerMove={event=>{
      const el=event.currentTarget;
      if(!el.hasPointerCapture(event.pointerId))return;
      turn(clamp(Number(el.dataset.angle) + (event.clientX - Number(el.dataset.origin))*120/el.clientWidth));
    }}>
    <svg viewBox="-20 -18 496 300" aria-hidden="true">
      <defs>
        <path id="cast-profile" d={profile} fillRule="evenodd"/>
        <linearGradient id="bronze-grain" x1="0" y1=".1" x2="1" y2=".31"
          gradientTransform={`translate(${(sin*.36).toFixed(3)} 0)`} spreadMethod="reflect">
          {brass.map((color,i)=><stop key={color} offset={i/7} stopColor={color}/>)}
        </linearGradient>
        <linearGradient id="cast-edge" x1="0" y1="0" x2=".02" y2="1">
          <stop stopColor="#cf874b"/><stop offset=".05" stopColor="#462917"/>
          <stop offset=".57" stopColor="#925b33"/><stop offset=".89" stopColor="#341604"/>
          <stop offset="1" stopColor="#9f673a"/>
        </linearGradient>
        <radialGradient id="cast-shadow">
          <stop stopOpacity=".93"/><stop offset="1" stopOpacity="0"/>
        </radialGradient>
        <pattern id="cast-brush" width="12" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 1H12M0 4H12" stroke="#421700" strokeOpacity=".24"/>
          <path d="M0 2H12" stroke="#ffebc7" strokeOpacity=".32"/>
        </pattern>
      </defs>
      <ellipse cx="236" cy="222" rx="238" ry="22" fill="url(#cast-shadow)"/>
      <g transform={`translate(228 0) matrix(${cos.toFixed(4)} ${(-sin*.13).toFixed(4)} 0 .992 0 0)`}>
        <g transform="translate(-228 0)">
          <g fill="url(#cast-edge)" stroke="url(#cast-edge)" strokeWidth="1.3">
            {layers.map(z=><use key={z} href="#cast-profile" transform={transforms(z)}/>)}
          </g>
          <g transform={transforms(18)}>
            <use href="#cast-profile" fill="url(#bronze-grain)" stroke="#ffdea9" strokeWidth="1.9"/>
            <use href="#cast-profile" fill="url(#cast-brush)" stroke="#603517" strokeWidth=".8"/>
          </g>
        </g>
      </g>
      <g stroke="#efc487" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M22 227C45 273 411 273 434 227" opacity=".7"/>
        <path d="M23 245 20 225 40 230M433 245 436 225 416 230"/>
        <circle cx={228+sin*190} cy={261-sin*sin*12} r="5" fill="#f0bc74"/>
      </g>
    </svg>
    <span>Drag to rotate</span>
  </div>;
}
