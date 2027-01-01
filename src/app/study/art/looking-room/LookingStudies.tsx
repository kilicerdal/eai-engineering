import './looking-studies.css';

function Gaze() {
  return <>
    <defs>
      <clipPath id="study-eyelids"><path d="M-61 2Q-4-45 60-2Q13 34-61 2Z"/></clipPath>
      <radialGradient id="study-iris">
        <stop stopColor="#c19f63"/><stop offset=".77" stopColor="#658179"/><stop offset="1" stopColor="#233c35"/>
      </radialGradient>
    </defs>
    {[-1,0,1].map(direction =>
      <g key={direction} transform={`translate(${260+160*direction} 69) rotate(${direction*4})`}>
        <path fill="#d7c6a9" d="M-63-3Q-15-62 64-6Q21 28-11 22Q-45 17-63-3Z"/>
        <g clipPath="url(#study-eyelids)">
          <rect x="-66" y="-32" width="132" height="64" fill="#fffaf0"/>
          <g transform={`translate(${direction*20} 0)`}>
            <circle r="20" fill="url(#study-iris)"/>
            {Array.from({length:32},(_,i)=><path key={i} transform={`rotate(${11.25*i})`} d="M0 10L1 18" stroke="#1c352e" opacity=".45"/>)}
            <circle r="9" fill="#172822"/><circle cx="-5" cy="-6" r="3.5" fill="#fff9ed"/>
          </g>
        </g>
        <g fill="none" stroke="#3f3830" strokeLinecap="round">
          <path strokeWidth="3" d="M-61 2Q-4-45 60-2"/>
          <path strokeWidth="1.6" d="M60-2Q13 34-61 2"/>
          <path d="M-51-10Q-12-48 55-14M-39 17Q-16 30 21 19M16-44Q-23-51-51-27"/>
        </g>
        <path stroke="#9f482d" strokeWidth="1.4" d={`M${direction*20} 7l${direction*39} 51`}/>
        <circle cx={direction*59} cy="58" r="4" fill="#9f482d"/>
      </g>
    )}
  </>;
}

function Distance() {
  return <>
    <defs>
      <clipPath id="study-portrait-frame"><rect width="142" height="126"/></clipPath>
      <g id="study-portrait">
        <path fill="#293f39" d="M-70 134Q-70 89-34 77Q-16 70-21 46C-40 37-47 4-27-11C-8-28 26-23 30 5L29 12L39 27L31 29L33 34L30 37L32 40L29 44Q33 58 11 54Q6 72 27 78Q54 87 54 134Z"/>
        <path fill="#a26646" d="M-17 64Q-10 79 15 75L41 84Q12 108-39 77Z"/>
        <circle cx="-37" cy="14" r="18" fill="#293f39"/>
        <path d="M-37 26C-2 17 1 0 5-14M-22 39Q-4 54 10 53M12 15L26 12L22 16M-45 26Q-24 2-30-7" fill="none" stroke="#e1c697" strokeWidth="1.2"/>
      </g>
    </defs>
    {[.76,1.22,2.09].map((scale,i)=>
      <g key={scale} transform={`translate(${29+i*160} 17)`} clipPath="url(#study-portrait-frame)">
        <rect width="142" height="126" fill="#d3b78e"/>
        <path d="M0 87L142 64V126H0Z" fill="#c9a27d"/>
        <use href="#study-portrait" transform={`translate(${72-12*i} ${58-i*13}) scale(${scale})`}/>
      </g>
    )}
  </>;
}

function Space() {
  return <>
    <path d="M0 0H520V160H0Z" fill="#d9d4bf"/>
    <path d="M0 0L310 37V108L0 160Z" fill="#bdb9a4"/>
    <path d="M310 37L520 0V160L310 108Z" fill="#8d9987"/>
    <path d="M0 160L310 108L520 160Z" fill="#f9edd5"/>
    <path d="M80 21L149 29V110L80 126ZM159 30L207 36V99L159 108Z" fill="#f9edd5"/>
    <path d="M359 56L411 48V133L359 120Z" fill="#3a524c"/>
    <g fill="none" stroke="#334b43" strokeWidth="1.35">
      <path d="M0 0L310 37L520 0M310 37V108M0 160L310 108L520 160"/>
      <path d="M12 129L310 91L438 126M0 145L310 100L520 150"/>
      <path d="M0 160L456 84M102 160L456 84M192 160L456 84M282 160L456 84M375 160L456 84M0 0L456 84"/>
    </g>
    <g fill="none" stroke="#a44424" strokeWidth="1.5" strokeDasharray="6 4">
      <path d="M520 0L118 70L520 160M118 70L433 160M118 70L335 160M118 70L227 160"/>
    </g>
    <circle cx="118" cy="70" r="5" fill="#a44424"/>
    <circle cx="456" cy="84" r="5" fill="#233930"/>
  </>;
}

function Marks() {
  return <g fill="#934429">
    <g transform="translate(32 69) rotate(-14)">
      {Array.from({length:34},(_,i)=>{
        const y=i*2.1;
        return <path key={i} stroke="#934429" opacity={.4+i%6/10} strokeWidth={1+i%4*.54}
          d={`M${(i*11)%19} ${y}q42 ${i%8-19} ${84+((i*23)%60)} ${i%9-12}`}/>;
      })}
    </g>
    <path d="M193 63Q222 40 285 27L298 28L306 25L323 69L320 72L326 77L323 87Q268 93 212 127L208 124L203 126L201 113L196 113L184 70Z"/>
    <path d="M192 78Q242 44 310 39M210 117Q250 92 320 82" fill="none" stroke="#f4ddbf" strokeWidth="2" opacity=".32"/>
    <g transform="translate(343 61) rotate(-16)">
      {Array.from({length:38},(_,i)=>
        <path key={i} transform={`translate(${i%6*22+(i*5)%13} ${Math.floor(i/6)*12+i%3}) rotate(${i%5*7-20})`}
          d="M0 0L16-5L21-1L17 0L23 2L5 7L1 6Z" opacity={.55+i%5/10}/>
      )}
    </g>
  </g>;
}

const studies:Record<string,{drawing:React.ReactNode; description:string}>={
  reflections:{drawing:<Gaze/>,description:'Three eyes look toward three different points traced by fine lines.'},
  'care-and-distance':{drawing:<Distance/>,description:'The same face at three distances fills more and more of a fixed frame.'},
  'constructed-space':{drawing:<Space/>,description:'Two sets of lines converge on different points in one room.'},
  'marks-and-authority':{drawing:<Marks/>,description:'One pigment applied as dry brush, opaque paint and broken color, from left to right.'},
};

export default function LookingStudies({id}:{id:string}) {
  const study=studies[id];
  if(!study) return null;
  return <svg role="img" aria-label={study.description} className="looking-study-study" viewBox="0 0 520 160">
    {study.drawing}
  </svg>;
}
