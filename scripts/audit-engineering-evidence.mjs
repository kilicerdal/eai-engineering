import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const issues = [];
const freshnessNotes = [];
const readJson = async (file) => JSON.parse(await readFile(path.join(root, file), "utf8"));
const ledger = await readJson("src/data/project-claim-ledger.json");
const ids = new Set();
const today = new Date();
const utcToday = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
const staleAfterDays = 120;

if (!/^\d{4}-\d{2}-\d{2}$/.test(ledger.reviewedOn) || Number.isNaN(Date.parse(ledger.reviewedOn))) {
  issues.push(`Invalid portfolio review date: ${ledger.reviewedOn}`);
} else {
  const ledgerAgeDays = Math.floor((utcToday - Date.parse(`${ledger.reviewedOn}T00:00:00Z`)) / 86_400_000);
  if (ledgerAgeDays < 0) issues.push(`Portfolio review date is in the future: ${ledger.reviewedOn}`);
  else if (ledgerAgeDays > staleAfterDays) freshnessNotes.push(`Portfolio ledger is ${ledgerAgeDays} days old; refresh release and source observations.`);
}

for (const project of ledger.projects) {
  if (ids.has(project.id)) issues.push(`Duplicate project id: ${project.id}`);
  ids.add(project.id);
  const date = project.reviewedOn ?? ledger.reviewedOn;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) issues.push(`${project.id}: invalid review date ${date}`);
  else {
    const ageDays = Math.floor((utcToday - Date.parse(`${date}T00:00:00Z`)) / 86_400_000);
    if (ageDays < 0) issues.push(`${project.id}: review date is in the future (${date})`);
    else if (ageDays > staleAfterDays) freshnessNotes.push(`${project.id}: release/source snapshot is ${ageDays} days old (reviewed ${date})`);
  }
  if (project.sourceCommit && !/^[a-f0-9]{40}$/i.test(project.sourceCommit)) issues.push(`${project.id}: invalid source commit`);
  if (project.evidence) {
    const localPath = path.join(root, "public", project.evidence.replace(/^\//, ""));
    try { await readFile(localPath); } catch { issues.push(`${project.id}: missing bundled evidence ${project.evidence}`); }
  }
  const routePath = project.caseRoute.split("#")[0];
  if (routePath.startsWith("/engineering")) {
    const page = path.join(root, "src/app", routePath.replace(/^\//, ""), "page.tsx");
    try { await readFile(page); } catch { issues.push(`${project.id}: missing case route ${project.caseRoute}`); }
  }
  for (const field of ["repository", "releaseUrl"]) {
    if (project[field] && !project[field].startsWith("https://")) issues.push(`${project.id}: ${field} must use HTTPS`);
  }
  if (Boolean(project.releaseObserved) !== Boolean(project.releaseUrl)) {
    issues.push(`${project.id}: releaseObserved and releaseUrl must either both be present or both be empty`);
  }
  if (project.releaseObserved && project.releaseUrl && project.repository) {
    try {
      const repository = new URL(project.repository);
      const release = new URL(project.releaseUrl);
      const repositoryPath = repository.pathname.replace(/\/$/, "");
      const expectedPath = `${repositoryPath}/releases/tag/${encodeURIComponent(project.releaseObserved)}`;
      if (release.origin !== repository.origin || release.pathname !== expectedPath) {
        issues.push(`${project.id}: observed release URL does not match repository and release tag ${project.releaseObserved}`);
      }
    } catch {
      issues.push(`${project.id}: repository or release URL is malformed`);
    }
  }
}

const order = await readJson("public/evidence/order-once.json");
const controlRetry = order.control.steps.find((step) => step.action === "checkout" && step.expected.sameOrder === true);
const faultRetry = order.fault.steps.find((step) => step.action === "checkout" && step.expected.sameOrder === true);
if (!order.control.passed || controlRetry?.actual.status !== 200 || controlRetry?.actual.sameOrder !== true) issues.push("Order replay control no longer matches the published claim (200 + same order)");
if (faultRetry?.actual.status !== 201 || faultRetry?.actual.sameOrder !== false) issues.push("Order replay fault no longer matches the published claim (201 + different order)");

const claim = await readJson("public/evidence/claim-redelivery.json");
if (claim.stages.find((stage) => stage.id === "ack-loss")?.persistedClaims !== 1 || claim.stages.find((stage) => stage.id === "redelivery")?.sameClaimAsFirst !== true || claim.stages.find((stage) => stage.id === "changed-object")?.apiStatus !== 409) issues.push("Claim redelivery evidence no longer matches its identity and conflict claims");

const settlement = await readJson("public/evidence/settlementlab-v41/summary.json");
if (settlement.controls.cases !== 145 || settlement.day.planned_trades !== 240 || settlement.day.reconciliation !== "BALANCED") issues.push("SettlementLab V4.1 evidence no longer matches its published counts/status");

const reliability = await readJson("public/evidence/agent-reliability-lab.json");
if (reliability.evaluation.incidents !== 8 || reliability.evaluation.repeats !== 3 || reliability.evaluation.baseline.strict_pass !== 19 || reliability.evaluation.recovery.strict_pass !== 23) issues.push("Reliability Lab counts no longer match the bounded summary claim");

const workbench = await readFile(path.join(root, "src/components/engineering/ProjectTrustWorkbench.tsx"), "utf8");
const linkedArtifacts = [...workbench.matchAll(/href:\s*["'](\/evidence\/[^"']+)["']/g)].map((match) => match[1]);
for (const artifact of new Set(linkedArtifacts)) {
  try { await readFile(path.join(root, "public", artifact.slice(1))); } catch { issues.push(`Workbench links to missing artifact ${artifact}`); }
}

if (issues.length) {
  console.error(`Engineering evidence audit failed (${issues.length}):\n- ${issues.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`Engineering evidence audit passed: ${ledger.projects.length} ledger entries, ${new Set(linkedArtifacts).size} workbench artifacts, 4 evidence records checked.`);
  for (const note of freshnessNotes) console.warn(`REVIEW SOON: ${note}`);
  if (!freshnessNotes.length) console.log(`Release/source freshness passed: all dated snapshots are within ${staleAfterDays} days of review.`);
}
