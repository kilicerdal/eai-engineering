/** The three masks share the original foundry illustration's coordinate system.
 * Highlights stop at each bevel, so light never crosses a counter or the bench.
 */
export default function FoundryLight(){
  return <svg aria-hidden="true" className="foundry-light" viewBox="0 0 1860 846">
    <defs>
      <clipPath id="bronze-e">
        <path id="edge-e" clipRule="evenodd" d="M1078 489L877 492C877 596 990 631 1067 529Q1058 623 975 642C866 665 788 576 806 460C818 370 886 303 970 310C1042 317 1087 377 1078 489ZM880 452L1006 449C1015 339 896 325 880 452Z"/>
      </clipPath>
      <clipPath id="bronze-a">
        <path id="edge-a" clipRule="evenodd" d="M1057 644Q1072 634 1090 592L1244 202L1301 198L1484 646L1493 662L1363 656Q1371 644 1365 617L1336 528L1173 527L1139 616Q1131 639 1142 648ZM1187 478L1319 477L1256 300Z"/>
      </clipPath>
      <clipPath id="bronze-i">
        <path id="edge-i" d="M1512 189L1652 176Q1631 186 1631 212L1634 637Q1636 660 1657 669L1515 663Q1536 650 1536 628L1533 217Q1533 195 1512 189Z"/>
      </clipPath>
      <linearGradient id="rim-light" x1=".25" y1="0" x2=".55" y2="1">
        <stop stopColor="#dcf7ff"/><stop offset=".08" stopColor="#deeafa" stopOpacity=".74"/>
        <stop offset=".24" stopColor="#ffba68" stopOpacity=".2"/>
        <stop offset=".38" stopColor="#ffedc6" stopOpacity=".85"/>
        <stop offset=".51" stopColor="#7c390e" stopOpacity=".25"/>
        <stop offset=".94" stopColor="#361606" stopOpacity=".64"/>
        <stop offset="1" stopColor="#ffcd82"/>
      </linearGradient>
      <linearGradient id="bronze-brush" x2="1" y2=".16">
        <stop stopColor="#e9a564" stopOpacity="0"/>
        <stop offset=".36" stopColor="#ffcb86" stopOpacity=".14"/>
        <stop offset=".45" stopColor="#fff2d3" stopOpacity=".32"/>
        <stop offset=".5" stopColor="#ffdea3" stopOpacity=".2"/>
        <stop offset=".66" stopColor="#fff0bf" stopOpacity=".1"/>
        <stop offset="1" stopColor="#e6a05d" stopOpacity="0"/>
      </linearGradient>
      {/* Warm window reflected in brushed metal. All three faces share a horizon. */}
      <linearGradient id="foundry-window" gradientUnits="userSpaceOnUse" x1="0" x2="52" y1="180" y2="664">
        <stop stopColor="#fff4d2" stopOpacity=".32"/>
        <stop offset=".18" stopColor="#cea070" stopOpacity="0"/>
        <stop offset=".49" stopColor="#ffefc4" stopOpacity=".12"/>
        <stop offset=".53" stopColor="#792f06" stopOpacity=".06"/>
        <stop offset=".75" stopColor="#181311" stopOpacity=".16"/>
        <stop offset="1" stopColor="#f6a75d" stopOpacity=".22"/>
      </linearGradient>
      {/* Reflected glass and mullions share the same angle on all three letters. */}
      <linearGradient id="foundry-glass" gradientUnits="userSpaceOnUse" x1="840" y1="275" x2="968" y2="562">
        <stop stopColor="#abd6f5" stopOpacity="0"/>
        <stop offset=".24" stopColor="#fff8d6" stopOpacity=".14"/>
        <stop offset=".26" stopColor="#372313" stopOpacity=".08"/>
        <stop offset=".30" stopColor="#bbddf2" stopOpacity=".17"/>
        <stop offset=".53" stopColor="#eaf8ff" stopOpacity=".04"/>
        <stop offset=".56" stopColor="#703d1f" stopOpacity=".14"/>
        <stop offset=".82" stopColor="#f5bd6d" stopOpacity=".12"/>
        <stop offset="1" stopColor="#ffda99" stopOpacity="0"/>
      </linearGradient>
      <pattern id="turned-metal" width="71" height="8" patternTransform="rotate(-7)" patternUnits="userSpaceOnUse">
        <path d="M0 1h71m-58 4h37" stroke="#ffedc9" strokeWidth=".7" opacity=".19"/>
        <path d="M0 3h71m-32 4h32" stroke="#462216" strokeWidth=".6" opacity=".21"/>
      </pattern>
      <linearGradient id="shaft" gradientUnits="userSpaceOnUse" x1="600" y1="90" x2="1200" y2="415">
        <stop stopColor="#ffd597" stopOpacity=".22"/><stop offset="1" stopColor="#ffbf72" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="satin" x1="0" y1="0" x2="1" y2=".5">
        <stop stopColor="#ffc465" stopOpacity="0"/><stop offset=".46" stopColor="#ffdf8c" stopOpacity=".09"/>
        <stop offset=".54" stopColor="#fff4d9" stopOpacity=".45"/><stop offset=".59" stopColor="#ffe4b2" stopOpacity=".20"/>
        <stop offset="1" stopColor="#ffd480" stopOpacity="0"/>
      </linearGradient>
      {/* The cool reflection is confined to the upper, window-facing lip. */}
      <linearGradient id="skylight" x1="0" y1="0" x2=".06" y2="1">
        <stop stopColor="#9cdeff"/>
        <stop offset=".06" stopColor="#94d0f4" stopOpacity=".55"/>
        <stop offset=".25" stopColor="#87b7d4" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="cast-falloff" x2=".96" y2=".18">
        <stop stopColor="#0c0603" stopOpacity=".62"/>
        <stop offset=".45" stopColor="#120b09" stopOpacity=".24"/>
        <stop offset="1" stopColor="#1b1109" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id="foot-shadow">
        <stop stopColor="#090300"/>
        <stop offset=".54" stopColor="#0b0600" stopOpacity=".62"/>
        <stop offset="1" stopColor="#1d0c01" stopOpacity="0"/>
      </radialGradient>
    </defs>
    {/* Shadows meet the feet of the letters. The light travels parallel to the
        diagonal edges of the window in the base image. */}
    <g className="cast-faces">
    <path fill="#120804" opacity=".36" d="M1301 198l57 10 183 448-48 6ZM1652 176l36 15 4 458-35 20q-22-8-23-32l-3-425q0-26 21-36ZM994 314Q1090 351 1078 489l40-6Q1122 335 994 314Z"/>
    <g fill="url(#cast-falloff)">
      <path d="M924 647l66 1 735 198h-97Z"/>
      <path d="M1062 645l80 3 333 89-86 5Z"/>
      <path d="M1363 656l130 6 367 102v46Z"/>
      <path d="M1515 663l142 6 203 60v41Z"/>
    </g>
    <path stroke="#100601" strokeWidth="4" strokeLinecap="round" opacity=".86" fill="none"
      d="M916 645q32 5 60-1M1061 645l78 4M1364 657l128 6M1517 664l137 6"/>
    <g fill="url(#foot-shadow)">
      <ellipse cx="948" cy="649" rx="113" ry="16"/>
      <ellipse cx="1104" cy="650" rx="90" ry="16"/>
      <ellipse cx="1432" cy="664" rx="135" ry="21"/>
      <ellipse cx="1608" cy="671" rx="130" ry="17"/>
    </g>
    {['e','a','i'].map((letter,index)=>
      <g key={letter} clipPath={`url(#bronze-${letter})`}>
        <path d="M780 155h900v525H780Z" fill="url(#foundry-window)"/>
        <path d="M780 155h900v525H780Z" fill="url(#foundry-glass)"/>
        <path d="M780 155h900v525H780Z" fill="url(#turned-metal)"/>
        <use href={`#edge-${letter}`} stroke="url(#rim-light)" fill="none" strokeWidth="5" strokeLinejoin="round"/>
        <use href={`#edge-${letter}`} stroke="url(#skylight)" fill="none" strokeWidth="12" strokeLinejoin="round"/>
        <path className="specular" d={`M${[714,1060,1340][index]} 130h420v550h-420Z`} fill="url(#satin)"/>
        <rect x={[784,1095,1416][index]} y="150" width="300" height="540" fill="url(#bronze-brush)"/>
      </g>
    )}
    </g>
    <g className="window-beams" fill="url(#shaft)">
      <path d="M452 0H615L1490 507L489 123ZM647 10L731 11L1470 440L662 118Z"/>
      <path d="M324 78L406 98L1340 538L329 150Z" opacity=".48"/>
    </g>
    <g fill="#fff0bc" className="brass-dust">
      {Array.from({length:32},(_,i)=><circle key={i} cx={500+i*127%650} cy={22+(i*127%650)*.47+(83*i%136)} r={i%4===0?1.7:.9}/>)}
    </g>
  </svg>;
}
