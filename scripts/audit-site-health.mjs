/** A local, read-only dashboard that brings existing content and route audits together. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const output = path.join(root, 'artifacts/site-health');
await mkdir(output, { recursive: true });

function run(script, args = []) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) throw new Error(`${script} failed:\n${result.stderr || result.stdout}`);
  return result.stdout.trim();
}
async function json(file) { return JSON.parse(await readFile(file, 'utf8')); }
function parseOutput(text) {
  const start = text.indexOf('{');
  if (start < 0) return text;
  return JSON.parse(text.slice(start));
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

const artText = run('scripts/audit-art-refinement.mjs');
const art = parseOutput(artText);
const daiFile = path.join(output, 'dai-triage.json');
run('scripts/audit-dai-cohesion.mjs', [daiFile]);
const dai = await json(daiFile);
const essayFile = path.join(output, 'art-editorial.json');
run('scripts/audit-dai-editorial.mjs', [essayFile]);
const essays = await json(essayFile);
const readingFile = path.join(output, 'reading-semantics.json');
run('scripts/audit-reading-semantics.mjs', [readingFile]);
const reading = await json(readingFile);
run('scripts/audit-learning-inventory.mjs');
const inventory = await json('/private/tmp/eai-learning-inventory.json');
const metadataText = run('scripts/audit-route-metadata.mjs');
const sourceHealth = await json(path.join(root, 'data/dai-source-health.json'));
const reviewedAt = Date.parse(sourceHealth.checkedAt || '');
const reviewAgeDays = Number.isFinite(reviewedAt) ? Math.floor((Date.now() - reviewedAt) / 86_400_000) : null;

const checks = [
  { name: 'Art collection', state: art.issues.length ? 'Needs attention' : 'Structure passes', value: `${art.counts.painters} painters · ${art.counts.paintings} paintings · ${art.images}/${art.counts.paintings} local images`, detail: `${art.referenceOnly} works use reference-only image records. Rights and historical claims still require editorial review.` },
  { name: 'Art essays', state: essays.issues.length ? 'Needs attention' : 'Structure passes', value: `${essays.counts.essays} essays · ${essays.counts.sections} sections`, detail: 'Checks citation indexes and structure; it does not independently authenticate interpretations or rights.' },
  { name: 'Discovery and question bank', state: dai.art.missingAttribution.length || dai.questions.editorialFlags.length ? 'Editorial review' : 'Structure passes', value: `${dai.counts.discoveries} discoveries · ${dai.counts.questions} questions`, detail: `${dai.questions.editorialFlags.length} question candidates flagged for a human check; flags are not confirmed errors. ${dai.art.referenceOnly.length} painting records have no local image.` },
  { name: 'Books', state: reading.issues.length ? 'Needs attention' : 'Navigation passes', value: `${reading.counts.books} books · ${reading.counts.sourceLabels} source labels reconciled`, detail: `${reading.counts.titleEntries} intentional title entries. This checks navigation labels, not OCR fidelity or the complete text.` },
  { name: 'Learning inventory', state: inventory.issues.length ? 'Needs attention' : 'Inventory passes', value: `${inventory.counts.certificationPaths} certification paths · ${inventory.counts.questions} questions`, detail: 'Local metadata only; this does not fetch external sources or verify every claim.' },
  { name: 'Reference freshness', state: reviewAgeDays === null ? 'Date unavailable' : reviewAgeDays > 7 ? 'Review due' : 'Recently checked', value: `${sourceHealth.available}/${sourceHealth.documents} source documents available · checked ${reviewAgeDays} days ago`, detail: sourceHealth.scope },
  { name: 'Route metadata', state: 'Pass', value: metadataText, detail: 'Public pages have sharing metadata; browser-local and recruiter pages are kept out of search indexing.' },
];

const report = { generatedAt: new Date().toISOString(), scope: 'Local maintenance dashboard built from existing structural audits. It does not call external services or certify factual accuracy.', checks };
await writeFile(path.join(output, 'summary.json'), JSON.stringify(report, null, 2) + '\n');
const cards = checks.map((check) => `<article class="card"><div class="top"><h2>${esc(check.name)}</h2><span>${esc(check.state)}</span></div><strong>${esc(check.value)}</strong><p>${esc(check.detail)}</p></article>`).join('\n');
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>eAI · Local site health</title><style>
:root{color-scheme:dark;--bg:#071521;--panel:#102337;--ink:#f0eadf;--muted:#bdc8d1;--gold:#e2bb7d;--line:#c5a26755}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 10% 0%,#173148 0,transparent 38%),var(--bg);color:var(--ink);font:16px/1.6 system-ui,sans-serif}main{max-width:1180px;margin:auto;padding:clamp(24px,6vw,72px)}header{border-bottom:1px solid var(--line);padding-bottom:26px;margin-bottom:24px}small,.eyebrow{letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-size:.75rem}h1{font:400 clamp(2.2rem,5vw,4rem)/1.05 Georgia,serif;margin:.35em 0}header p,.card p{color:var(--muted);max-width:75ch}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.card{border:1px solid var(--line);background:linear-gradient(145deg,#102337,#0c1b29);padding:22px;border-radius:10px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px}.top h2{font:400 1.4rem Georgia,serif;margin:0}.top span{font-size:.78rem;color:var(--gold);border:1px solid var(--line);padding:3px 8px;border-radius:20px}.card strong{display:block;margin-top:16px;color:#fff;font-weight:500}.card p{font-size:.9rem;margin-bottom:0}footer{border-top:1px solid var(--line);margin-top:24px;padding-top:16px;color:var(--muted);font-size:.85rem}a{color:var(--gold)}@media(max-width:700px){.grid{grid-template-columns:1fr}.top{align-items:flex-start;flex-direction:column}}
</style><main><header><small>Local maintainer view · No data uploaded</small><h1>Site health, at a glance.</h1><p>Freshness and structure checks for eAI and dAI. Green structural checks mean the audit found no formatting problem; they do not certify the underlying historical, scientific, or exam claims.</p><p>Generated ${esc(new Date(report.generatedAt).toLocaleString())}</p></header><section class="grid" aria-label="Audit results">${cards}</section><footer>Run <code>npm run audit:site-health</code> from the project root to refresh this local report. Detailed JSON and audit records remain in the ignored <code>artifacts/site-health/</code> folder.</footer></main></html>`;
await writeFile(path.join(output, 'index.html'), html);
console.log(`PASS: local dashboard generated at ${path.relative(root, path.join(output, 'index.html'))}`);
