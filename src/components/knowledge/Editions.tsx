import type {Story} from '@/lib/knowledge/story-types';

// Each study keeps the dates and event descriptions from its cited timeline.
// Pair one milestone with the year of recognition, including non-science awards.
const landmarks:Record<string,string>={
  'penicillin-award':'1928–1929', 'light-award':'1905', 'radium-award':'1898',
  'morrison-award':'1987', 'education-award':'1998', 'field-experiment-award':'1990s',
  'gravitational-waves-award':'14 September 2015', 'quantum-entanglement-award':'1970s–1980s',
  'mrna-award':'2005', 'crispr-award':'2011–2012', 'lithium-battery-award':'1985',
  'protein-structure-award':'2018–2020', 'han-kang-award':'2007', 'ernaux-award':'1983',
  'hidankyo-award':'1956', 'ican-award':'July 2017', 'goldin-award':'1990',
  'institutions-award':'2001',
};
export function AwardChronology({story}:{story: Story}) {
  const milestone=story.timeline.find(t=>t.date===landmarks[story.visual]);
  if (!milestone || !story.award) return null;
  return <dl className="kn-recognition">
    <div><dt>{milestone.title}</dt><dd>{milestone.date}</dd></div>
    <div><dt>Award year</dt><dd>{story.award.year}</dd></div>
  </dl>;
}

const fieldNotes:Record<string,[string,string,string]>={
  penicillin:['1928','St Mary’s Hospital, London','Culture dish'],
  light:['1887–1916','Laboratory','Illuminated metal surface'],
  'plate-tectonics':['1950s–1960s','Mid-ocean ridges','Echo sounding and magnetic surveys'],
  antikythera:['1900–1901','Antikythera shipwreck','Bronze fragments'],
  'cosmic-background':['1964–1965','Bell Laboratories','Horn-reflector antenna'],
};

export function FieldRecord({story}:{story:Story}) {
  const entry=fieldNotes[story.visual];
  if (!entry) return null;
  return <dl className="kn-log">
    {['Field notes','Setting','Evidence'].map((label,i)=>
      <div key={label}><dt>{label}</dt><dd>{entry[i]}</dd></div>)}
  </dl>;
}

// Single-ink drawings for the margin, independent of the interactive model.
const plates:Record<string,string>={
  penicillin:'M8 49a41 41 0 1 0 82 0a41 41 0 1 0-82 0M13 49a36 36 0 1 0 72 0a36 36 0 1 0-72 0M18 53q7-8 14-1t19-5t12 12t-11 14t-20-1t-14-19M41 25l7 7m6-9l-1 9m17 0l-9 2M31 26l-4 4m-3 5l9 4',
  light:'M6 64H96M12 75H90M22 63l39-45m-25 8l25-8v23M20 19Q12 26 20 32T20 48T20 63M11 74l9-10m9 10l9-10m9 10l9-10m9 10l9-10m9 10l9-10',
  'plate-tectonics':'M0 59h24l18-19l6 5l6-5l18 19h28M0 68h25l12-11l-2 32m65-21H72L58 57l3 32M48 89V54m-7 9l7-9l7 9M28 32H4l7-7m60 7h24l-7-7M0 78h30m70 0H68',
  antikythera:'M12 48a31 31 0 1 0 62 0a31 31 0 1 0-62 0M18 48a25 25 0 1 0 50 0a25 25 0 1 0-50 0M43 9v78M5 48h76M15 20l56 56m-56 0l56-56M68 23a13 13 0 1 0 26 0a13 13 0 1 0-26 0m13-19v37m-18-18h36',
  'cosmic-background':'M8 20l65 26l8 21H62L8 62ZM8 20q18 23 0 42m40-26L31 90h39L57 70m-31 20h58M48 36v32m-9 4h27M96 7L63 22m31 0L78 29',
};
export function Watermark({kind}:{kind:string}) {
  return <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
    <path d={plates[kind]}/>
  </svg>;
}
