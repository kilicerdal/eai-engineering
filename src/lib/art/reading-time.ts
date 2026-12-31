import 'server-only';
import type {PaperStudy} from './paper';
import type {picassoStudies} from './picasso-paper';

// Estimate the main reading only. Sources, extra activities and time looking are open-ended.
function estimate(parts: string[]) {
  return Math.max(1, Math.ceil(parts.join(' ').trim().split(/\s+/).length / 200));
}
export function sheetMinutes(s: PaperStudy) {
  return estimate([s.observation,s.material,s.paper,s.process,s.documented,s.limit,s.provenance,s.inscription,
    ...s.prompts.map(p=>p.text)]);
}
export function picassoMinutes(s: typeof picassoStudies[number]) {
  return estimate([s.lead,...s.looking.map(p=>p.text),...s.sections.flatMap(p=>p.paragraphs),...Object.values(s.evidence)]);
}
