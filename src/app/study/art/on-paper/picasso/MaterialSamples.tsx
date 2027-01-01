// Original technique diagrams. These are not facsimiles of the catalogue entries.
export function MaterialSample({ route }: { route: string }) {
  const kind = route === 'animals' ? 'Ink flow' : route === 'portraits' ? 'Graphite hatch' : 'Plate edge';
  return (
    <figure className="paper-sample">
      <svg viewBox="0 0 300 82" width="300" height="82" aria-hidden="true">
        {route === 'animals' ? (
          <g fill="currentColor">
            <path d="M10 58C93 48 51 5 134 18S157 80 291 21C173 95 150 35 118 29C71 19 88 53 10 58Z"/>
            <path d="M23 61C101 57 62 9 139 22S190 71 282 28M74 54C133 16 209 84 253 48" fill="none" stroke="currentColor" strokeWidth=".9"/>
            <circle cx="263" cy="47" r="2"/><circle cx="257" cy="54" r=".9"/>
          </g>
        ) : route === 'portraits' ? (
          <g stroke="currentColor" fill="none" strokeLinecap="round">
            {Array.from({length:46},(_,i) => {
              const x=22+i*4.9, y=43-31*Math.sin(i/14);
              return <path key={i} d={`M${x} ${79-y}q17 -13 ${36+i%5} ${y*1.6-67-i%4}`} strokeOpacity={.45+i%5*.12} strokeWidth={.7+i%4*.42}/>;
            })}
            {Array.from({length:18},(_,i) => <path key={i} d={`M${100+i*5} ${17+i%3}l33 ${44-i%5}`} strokeOpacity=".55"/>)}
          </g>
        ) : (
          <g fill="none" stroke="currentColor">
            <path d="M36 65V15H267V65Z" strokeWidth="3" opacity=".35"/>
            <path d="M37 66V16H268" stroke="#fffdf7" strokeWidth="3"/>
            <path d="M44 59V23H260V59Z" strokeWidth=".8"/>
            {Array.from({length:8},(_,i)=><path key={i} d={`M46 ${28+i*4}q80 ${-8+i*1.5} 125 -1t87 0`} strokeWidth=".8" opacity=".85"/>)}
          </g>
        )}
      </svg>
      <figcaption>Material study · {kind}</figcaption>
    </figure>
  );
}

export function SuiteMark() {
  return <svg className="paper-states" viewBox="0 0 158 44" aria-hidden="true">
    {Array.from({length:11},(_,i)=><rect key={i} x={1+i*12} y={1+i*.9} width="35" height="32" fill="#fcf8ed" stroke="#77502e"/>)}
    <path d="M126 15h24v22h-24z" stroke="#77502e" fill="#ded1b7"/>
  </svg>;
}
