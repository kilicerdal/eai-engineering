import 'server-only';
import type { Story } from '@/lib/knowledge/story-types';
import ScientificFigure from './ScientificFigure';

// The frontispieces are visual metaphors. Keep the annotated schematics available separately.
const titles: Record<string, string> = {
  antikythera: 'The geometry of a lost machine',
  'plate-tectonics': 'A seam in the ocean floor',
  'cosmic-background': 'A sky of ancient light',
  light: 'Light crossing a threshold',
  penicillin: 'The empty circle',
  'penicillin-award': 'A clearing in the field',
  'light-award': 'Light at the threshold',
  'radium-award': 'A trace in the ore',
  'morrison-award': 'Voices across the page',
  'education-award': 'An open door',
  'field-experiment-award': 'Two paths through the same question',
  'gravitational-waves-award': 'An echo across spacetime',
  'quantum-entanglement-award': 'A pair at a distance',
  'mrna-award': 'A message in transit',
  'crispr-award': 'A break in the pattern',
  'lithium-battery-award': 'Passage between layers',
  'protein-structure-award': 'The shape of a sequence',
  'han-kang-award': 'A branch through winter',
  'ernaux-award': 'The years in layers',
  'hidankyo-award': 'The reach of testimony',
  'ican-award': 'Many strands, one voice',
  'goldin-award': 'A longer view of work',
  'institutions-award': 'What holds up the arch',
};

const repeat = (count: number, fn: (i: number) => string) => Array.from({ length: count }, (_, i) => fn(i)).join('');
const circle = (x: number, y: number, r: number) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const round = Math.round;
function gear(x:number,y:number,r:number,teeth:number) {
  const point=(a:number,d:number)=>[x+round(d*Math.cos(a)),y+round(d*Math.sin(a))].join(' ');
  return circle(x,y,r*.8)+circle(x,y,r*.65)+circle(x,y,14)+circle(x,y,7)+
    repeat(8,i=>'M'+point(i*Math.PI/4,14)+'L'+point(i*Math.PI/4,r*.65))+
    'M'+repeat(teeth*4,i=>point(i*Math.PI/(2*teeth),i%4<2?r:r-8)+' ')+'Z';
}
function engraving(kind: string) {
  switch (kind) {
    case 'antikythera':
      return gear(231,186,140,48)+gear(436,140,80,28)+gear(380,281,80,28)+
        circle(231,186,150)+circle(231,186,157)+circle(436,140,95)+
        repeat(8,i=>'M'+(420+i*27)+' 0l-145 352');
    case 'plate-tectonics':
      return repeat(16,i=>`M-4 ${41+i*7}Q163 ${108+i*7} 273 ${34+i*5}L310 ${30+i*6}M330 ${30+i*6}Q435 ${111+i*6} 660 ${32+i*7}M-4 ${146+i*5}Q226 ${118+i*4} ${420+i*4} 365M660 ${156+i*6}Q467 ${140+i*7} 385 ${213+i*7}`);
    case 'cosmic-background':
      return repeat(21,i=>`M35 176C47 ${-32+i*21} 593 ${-32+i*21} 605 176M320 18Q${-245+i*56} 176 320 334`)+
        repeat(135,i=>{const r=Math.sqrt(i);return circle(round(320+Math.sin(i*2.4)*r*23),round(176+Math.cos(i*2.4)*r*12),1+i%3);});
    case 'light':
      return repeat(10,i=>`M-6 ${14+i*5}q20 -27 40 14t40 14t40 14t40 14t40 14t40 14t40 14t40 14L${500+i*14} ${12+i*4}M20 ${182+i*9}H620`)+circle(484,60,14);
    case 'penicillin':
      return circle(320,176,149)+circle(320,176,155)+circle(280,160,70)+repeat(19,i=>circle(280+round(7*Math.cos(i)),160+round(7*Math.sin(i)),9+i))+
      repeat(160,i=>{const r=Math.sqrt(i)*11,x=round(320+Math.sin(i*2.4)*r),y=round(176+Math.cos(i*2.4)*r);return Math.hypot(x-280,y-160)>77?circle(x,y,2+i%4):'';});
    case 'gravitational-waves-award':
      return repeat(27, i => circle(265 + round(45*Math.cos(i/5)), 177 + round(23*Math.sin(i/5)), 26 + i*8));
    case 'quantum-entanglement-award':
      return repeat(20,i=>circle(186+i*2,176,120-i*4) + circle(454-i*2,176,120-i*4));
    case 'light-award':
      return repeat(25,i=>`M-10 ${50+i*6}Q270 ${i*12} 350 250L720 ${i*8-130}`) + 'M160 250H575';
    case 'radium-award':
      return repeat(26,i=>`M${280+i*3} ${24+i*2}l${144-i} 76 -58 166 -122 51 -78 -162Z`);
    case 'penicillin-award':
      return circle(320,176,145) + circle(320,176,151) + repeat(135,i=>{
        const r=round(Math.sqrt(2400+i*125));
        return circle(round(320+Math.sin(i*2.39996)*r), round(176+Math.cos(i*2.39996)*r), 2+i%5);
      });
    case 'lithium-battery-award':
      return repeat(18,i=>`M90 ${55+i*12}l128 -50 43 40 -128 50ZM379 ${96+i*12}l128 -50 43 40 -128 50Z`)+
        repeat(9,i=>circle(300+i%3*22,100+i*20,5));
    case 'mrna-award':
      return repeat(12,i=>circle(320+i,176,114+i*3)) + repeat(9,i=>`M0 ${148+i*8}C230 350 243 ${5+i*9} 326 158S530 55 650 ${130+i*5}`);
    case 'crispr-award':
      return repeat(14,i=>`M-10 ${70+i*6}C143 0 167 ${370-i*4} 309 ${198-i*6}M340 ${130+i*6}C460 ${-90+i*6} 510 380 665 255`);
    case 'protein-structure-award':
      return repeat(20,i=>`M126 ${229+i*3}C-2 -62 634 ${91+i*6} 391 255S88 ${131-i*4} 341 115S566 199 457 310`);
    case 'morrison-award':
      return repeat(17,i=>`M320 145Q${198+i*4} ${44-i*4} ${68+i*8} ${117-i*5}v175Q182 ${230-i*3} 320 310Q462 ${226-i*3} ${572-i*8} ${292-i*5}v-175Q${457-i*3} ${51-i*3} 320 145`);
    case 'han-kang-award':
      return repeat(12,i=>`M${280+i*2} 370Q279 237 ${313+i*2} 145L${380+i*2} 24M${301+i} 191L${202+i} 127 181 33M${331+i} 116L${408+i} 97 467 36M${294+i} 251L383 ${205+i} 514 203M215 ${133+i}L118 105`);
    case 'ernaux-award':
      return repeat(17,i=>`M${90+i*14} ${104-i*5}h194v226h-194Z`);
    case 'education-award':
      return repeat(17,i=>`M${146+6*i} 300V${55+i*5}H${494-6*i}V300l150 80M${146+6*i} 300l-150 80`);
    case 'hidankyo-award':
      return repeat(13,i=>circle(134+i*28,202-i*4,30+i*9));
    case 'ican-award':
      return repeat(27,i=>`M0 ${20+i*12}C263 ${i*19} 238 177 328 177S470 10 670 ${57+i*12}`);
    case 'goldin-award':
      return repeat(24,i=>`M${-130+i*8} 16C165 46 173 ${315-i*8} 330 ${315-i*7}S498 -10 ${720+i*10} 40`);
    case 'institutions-award':
      return repeat(20,i=>`M${101+7*i} 330V239a${219-i*7} ${219-i*7} 0 0 1 ${438-i*14} 0v91`);
    case 'field-experiment-award':
      return repeat(14,i=>`M0 ${151+i*4}C243 219 220 ${20+i*7} 332 ${30+i*7}S420 162 670 ${130+i*4}M0 ${151+i*4}C243 129 220 ${220+i*7} 332 ${230+i*7}S420 175 670 ${175+i*4}`);
  }
}

const tones: Record<string, string> = {
  antikythera:'#72472d', penicillin:'#11634c', light:'#4e486f', 'plate-tectonics':'#2f646b', 'cosmic-background':'#1a4a82', Physics:'#345d85', Chemistry:'#21635f', Literature:'#74434a', Peace:'#4b557d', 'Physiology or Medicine':'#426951',
};
export default function NobelPlate({story, compact=false, feature=false}: {story:Story; compact?:boolean; feature?:boolean}) {
  const kind=story.visual, award=story.award, title=titles[kind];
  if(!title) return <ScientificFigure kind={kind} compact={compact}/>;
  const id=(feature?'feature-':'engraving-')+kind;
  return <>
    <figure className={'kn-figure' + (compact?' kn-figure-compact':'')}>
      <svg viewBox="0 0 640 352" className="kn-engraving" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={id} cx=".38" cy=".44" r=".72">
            <stop stopColor={tones[award?.field ?? kind] || '#715335'}/>
            <stop offset="1" stopColor="#091c27"/>
          </radialGradient>
          <linearGradient id={id+'-foil'} x2="1" y2=".23">
            <stop stopColor="#a77647"/><stop offset=".35" stopColor="#ffebba"/>
            <stop offset=".58" stopColor="#d4934a"/><stop offset=".82" stopColor="#fce4af"/><stop offset="1" stopColor="#d69550"/>
          </linearGradient>
        </defs>
        <path fill={'url(#'+id+')'} d="M0 0H640V352H0Z"/>
        <path d="M40 24H600V328H40ZM320 0V352M0 176H640" fill="none" stroke="#fff9df" strokeOpacity=".16"/>
        <path stroke={'url(#'+id+'-foil)'} strokeWidth="1.7" fill="none" d={engraving(kind)}/>
        {award&&<>
        <circle cx="320" cy="176" r="10" fill="#fff4ca"/>
        <rect x="504" y="286" width="136" height="66" fill="#091c27" fillOpacity=".88"/>
        <text x="618" y="331" className="kn-svg-year" textAnchor="end">{award.year}</text>
        </>}
      </svg>
      {!compact&&<figcaption>{title} · Conceptual illustration</figcaption>}
    </figure>
    {!compact&&<details className="nobel-diagram"><summary>{kind==='penicillin-award'?'Compare the three contributions':'See the annotated figure'}</summary><ScientificFigure kind={kind}/></details>}
  </>;
}
