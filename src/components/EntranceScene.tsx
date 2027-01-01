import type {entrances} from '@/lib/welcome';

// One continuous desktop bench line, with an independent composition in each view.
export default function EntranceScene({route}: {route: typeof entrances[number]['href']}) {
  return <svg aria-hidden="true" className="entrance-scene" viewBox="0 0 320 126" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g opacity=".32" strokeWidth=".7">
      <path d="M0 21H320M0 91H320M35 6V105M285 6V105" strokeDasharray="2 4"/>
      <path d="M0 105H320M0 110H320M0 122L69 105M320 122L251 105"/>
    </g>
    {route==='/engineering/problem' ? <g>
      <path d="M54 98V32H130V97M59 38H124M59 43H124M68 43V87M91 43V87M114 43V87" stroke="#9cb9c2"/>
      <path d="M63 58H73V88Q68 95 63 88ZM87 66H95V87Q91 91 87 87ZM109 58H119L117 90H111Z" fill="#29434e"/>
      <path d="M40 96H272V105H40ZM48 100H260" fill="#3d3930"/>
      <g transform="translate(167 59)">
        <circle r="28" fill="#172e35"/>
        <circle r="21"/><circle r="8"/><circle r="4" fill="#d2a668"/>
        {Array.from({length:16},(_,i)=><g key={i} transform={`rotate(${22.5*i})`}>
          <path d="M-3 -28V-33H3V-28" fill="#d6ad69"/>
          {i%2===0 && <path d="M-2 -8L-3 -21M2 -8L3 -21"/>}
        </g>)}
      </g>
      <path d="M218 94L234 27L261 94L236 35ZM224 67H255M241 62V72" fill="#3a4644"/>
      <circle cx="234" cy="26" r="5" fill="#dcb77a"/>
      <path d="M141 96A26 14 0 0 1 193 96" fill="#2a4145"/>
    </g> : route==='/study' ? <g>
      <path fill="#e1ba771f" stroke="none" d="M100 32L172 38L258 104H63Z"/>
      <path d="M60 96L46 40L115 21M64 96L51 43L116 25M43 96H76L81 104H37Z" fill="#29434e"/>
      <circle cx="48" cy="41" r="5" fill="#193440"/>
      <path d="M110 39Q111 19 133 16Q156 15 166 34Z" fill="#245156"/>
      <path d="M130 38Q144 52 150 36" fill="#f5da98"/>
      <path d="M222 95H277V104H222ZM230 85H270V95H230ZM226 99H273M232 90H268" fill="#32464a" stroke="#b6c9c4"/>
      <path d="M81 101L90 66Q132 61 158 76Q183 61 227 66L236 101Q179 97 158 105Q129 97 81 101Z" fill="#684a33"/>
      <path d="M87 97L97 61Q138 60 158 76Q183 60 220 61L230 97Q181 94 158 104Q136 94 87 97Z" fill="#edd6a0" stroke="#f9e2b6"/>
      <path d="M158 76V103M197 65L202 98L197 93L193 98L190 66" fill="#865a43" stroke="#805437"/>
      {[0,5,10,15].map(y=><path key={y} transform={`translate(0 ${y})`} d="M103 70Q134 69 149 78M166 78Q181 69 213 70" stroke="#805437" strokeWidth=".8"/>)}
    </g> : <g>
      <path d="M74 90H242L258 104H58ZM90 89V17H218V89M85 90V12H223V90" fill="#153342"/>
      <path d="M68 99H248M80 95H237M90 23H218" opacity=".6"/>
      <path d="M105 33A52 52 0 0 0 161 74M189 74A52 52 0 0 0 229 53" stroke="#98c6c3" strokeDasharray="2 4"/>
      <path d="M144 23L108 60M164 23V74M184 23V74M204 23V74"/>
      <circle cx="108" cy="60" r="10" fill="#d3a460"/>
      <circle cx="104" cy="56" r="2.5" fill="#fff3c7" stroke="none"/>
      {[144,164,184,204].map(x=><g key={x}>
        <circle cx={x} cy="23" r="2" fill="currentColor"/>
        <circle cx={x} cy="74" r="10" fill="#315354" strokeDasharray={x===144?'2 3':undefined} opacity={x===144 ? .45 : 1}/>
        <path d={`M${x-6} 73q0 -4 5 -5`} stroke="#bed6cb"/>
      </g>)}
    </g>}
  </svg>;
}
