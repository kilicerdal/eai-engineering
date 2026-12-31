/** The three masks share the original foundry illustration's coordinate system.
 * Highlights stop at each bevel, so light never crosses a counter or the bench.
 */
export default function FoundryLight(){
  return <svg aria-hidden="true" className="foundry-light" viewBox="0 0 1860 846">
    <defs>
      <clipPath id="bronze-e">
        <path clipRule="evenodd" d="M1078 489L877 492C877 596 990 631 1067 529Q1058 623 975 642C866 665 788 576 806 460C818 370 886 303 970 310C1042 317 1087 377 1078 489ZM880 452L1006 449C1015 339 896 325 880 452Z"/>
      </clipPath>
      <clipPath id="bronze-a">
        <path clipRule="evenodd" d="M1057 644Q1072 634 1090 592L1244 202L1301 198L1484 646L1493 662L1363 656Q1371 644 1365 617L1336 528L1173 527L1139 616Q1131 639 1142 648ZM1187 478L1319 477L1256 300Z"/>
      </clipPath>
      <clipPath id="bronze-i">
        <path d="M1512 189L1652 176Q1631 186 1631 212L1634 637Q1636 660 1657 669L1515 663Q1536 650 1536 628L1533 217Q1533 195 1512 189Z"/>
      </clipPath>
      <linearGradient id="bronze-brush" x2="1" y2=".16">
        <stop stopColor="#e9a564" stopOpacity="0"/>
        <stop offset=".36" stopColor="#ffcb86" stopOpacity=".14"/>
        <stop offset=".45" stopColor="#fff2d3" stopOpacity=".38"/>
        <stop offset=".5" stopColor="#ffdea3" stopOpacity=".2"/>
        <stop offset=".66" stopColor="#fff0bf" stopOpacity=".1"/>
        <stop offset="1" stopColor="#e6a05d" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id="foot-shadow">
        <stop stopColor="#090500" stopOpacity=".96"/>
        <stop offset=".54" stopColor="#0b0600" stopOpacity=".62"/>
        <stop offset="1" stopColor="#1d0c01" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <g fill="url(#foot-shadow)">
      <ellipse cx="948" cy="649" rx="104" ry="10"/>
      <ellipse cx="1104" cy="650" rx="83" ry="9"/>
      <ellipse cx="1432" cy="664" rx="101" ry="10"/>
      <ellipse cx="1608" cy="671" rx="112" ry="12"/>
    </g>
    {['e','a','i'].map((letter,index)=>
      <g key={letter} clipPath={`url(#bronze-${letter})`}>
        <rect x={[784,1095,1416][index]} y="150" width="300" height="540" fill="url(#bronze-brush)"/>
      </g>
    )}
  </svg>;
}
