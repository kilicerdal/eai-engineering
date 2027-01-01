const tones: Record<string, string> = {
  Physics:'#345d85', Chemistry:'#21635f', Literature:'#74434a', Peace:'#4b557d', 'Physiology or Medicine':'#426951',
};
export const fieldTone = (field:string) => tones[field] ?? '#715335';

const lines: Record<string, string> = {
  Physics: "M4 20Q20 -3 36 20Q20 43 4 20ZM20 4Q43 20 20 36Q-3 20 20 4Z",
  Chemistry: "M20 6L32 13V27L20 34L8 27V13ZM8 13L20 20L32 13M20 20V34",
  Peace: "M10 31Q9 10 31 9Q29 30 10 31ZM8 33L25 15M15 26L14 17M19 22H27",
  Literature: "M20 14Q13 10 6 11V27Q14 26 20 30Q26 26 34 27V11Q27 10 20 14V30M10 7L20 11L30 7",
  "Physiology or Medicine": "M17 7H23V17H33V23H23V33H17V23H7V17H17ZM12 12L9 9M28 12L31 9M12 28L9 31M28 28L31 31",
};
export default function FieldSeal({field}:{field:string}) {
  return <svg viewBox="0 0 44 44" className="kn-seal" width="44" height="44" aria-hidden="true" fill="none" stroke="#f1cf8f">
    <circle cx="22" cy="22" r="21" fill={fieldTone(field)}/>
    <circle cx="22" cy="22" r="18" strokeOpacity=".65" strokeDasharray="1 2"/>
    <path transform="translate(2 2)" strokeWidth="1.4" d={lines[field] ?? 'M7 16L20 8L33 16H7ZM11 18V28M17 18V28M23 18V28M29 18V28M7 30H33'}/>
  </svg>;
}
