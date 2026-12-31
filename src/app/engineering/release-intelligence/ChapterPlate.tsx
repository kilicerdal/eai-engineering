import "server-only";

// Decorative copperplate drawings. Quantities in the study are rendered separately.
const ring = (x: number, y: number, r: number) =>
  `M${x-r} ${y}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0`;
const repeat = (n:number, line:(i:number)=>string) =>
  Array.from({length:n}, (_,i)=>line(i)).join("");
const pan = (x:number) => `M${x} 44l-36 54h72l-36 -54v54m-36 0q36 38 72 0m-64 5h56m-50 5h44`;
const dial = ring(180,76,63)+ring(180,76,57)+ring(180,76,6);
function etching(chapter:string) {
  switch (chapter) {
    case "decision":
      return pan(90)+pan(270)+ring(180,38,9)+
        "M90 44Q95 35 171 38M189 38Q265 35 270 44M180 16V29M178 47L173 119H187L182 47M141 130Q180 109 219 130ZM136 134H224";
    case "penny":
      return repeat(4,i=>ring(147+3*i,76,59))+ring(156,76,51)+
        "M173 52a28 28 0 1 0 0 48M170 57a22 22 0 1 0 0 38M161 38L145 114M215 76H293m-8 -7 8 7 -8 7";
    case "architecture":
      return repeat(3,i=>`M180 ${12+i*30}l97 32 -97 32 -97 -32Z`)+
        "M83 44V104M277 44V104M180 76V136M138 26l97 32M222 26L125 58M100 39l96 32M260 39L164 71";
    case "policy":
      return "M104 128V25H256V128M114 128V35H246V128M94 128H124M236 128H266M52 80H174l-9 -9m9 9 -9 9M215 80H310"+
        repeat(10,i=>`M${191+i*3} 35v90`)+ring(205,81,22);
    case "cases":
      return repeat(3,i=>ring(155,67,48+i*4))+
        "M194 106L205 116L212 109L202 99M201 118L214 105L265 137L252 149ZM212 114L255 142"+
        repeat(4,i=>`M125 ${46+i*13}h60`)+ring(155,72,11);
    case "ai":
      return repeat(3,i=>ring(72,34+i*42,8)+ring(288,34+i*42,8)+
        repeat(4,j=>`M80 ${34+i*42}L171 ${22+j*36}M189 ${22+j*36}L280 ${34+i*42}`))+
        repeat(4,i=>ring(180,22+i*36,9));
    case "review":
      return dial+"M180 70V31M185 80L214 99M180 19v9M180 133v-9M123 76h9M237 76h-9M140 36l6 6M220 36l-6 6M140 116l6 -6M220 116l-6 -6";
    case "evidence":
      return "M104 22H250V134H104ZM110 22V134M132 22V134M140 39H229M140 45H215"+
        repeat(3,i=>`M115 ${61+25*i}l5 6 7 -10M140 ${63+25*i}h93m-93 6h62`);
    case "implementation":
      return "M102 38L60 76L102 114M110 38L68 76L110 114M250 38L292 76L250 114M258 38L300 76L258 114"+
        ring(180,76,23)+ring(180,76,39)+ring(180,76,44)+
        repeat(16,i=>{const a=i*Math.PI/8,point=(r:number)=>[180+Math.round(r*Math.cos(a)),76+Math.round(r*Math.sin(a))].join(" ");return "M"+point(44)+"L"+point(54);});
    case "explore":
      return dial+"M180 5V28M180 124V147M109 76H132M228 76H251M132 124L163 59L228 28L197 93ZM132 124L228 28M163 59L197 93M141 37l9 9M219 115l-9 -9";
    case "verdict":
      return repeat(4,i=>ring(180,76,51+i*4))+"M148 74l21 21 43 -46M148 82l21 21 43 -46M148 90l21 21 43 -46";
  }
}
export default function ChapterPlate({chapter}:{chapter:string}) {
  const foil = "ri-foil-"+chapter;
  return (
    <svg className="ri-plate" viewBox="0 0 360 152" aria-hidden="true" focusable="false" fill="none">
      <defs>
        <linearGradient id={foil} x2="1" y2=".2">
          <stop stopColor="#b77e49"/><stop offset=".3" stopColor="#ffe7b7"/>
          <stop offset=".5" stopColor="#d39052"/><stop offset=".7" stopColor="#ffebbd"/><stop offset="1" stopColor="#bf8851"/>
        </linearGradient>
      </defs>
      <path d="M0 76H360M180 0V152M70 4V148M290 4V148M39 24H321M39 128H321" stroke="#84b5bd" strokeOpacity=".23" strokeDasharray="3 3"/>
      <path d="M8 70V82M13 72V80M18 72V80M23 72V80M28 72V80M33 70V82M352 70V82M347 72V80M342 72V80M337 72V80M332 72V80M327 70V82" stroke="#adbea9"/>
      <path d={etching(chapter)} stroke={`url(#${foil})`} strokeWidth="1.65" strokeLinejoin="round"/>
    </svg>
  );
}
