import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const issues = [];
const readJson = async (file) => JSON.parse(await readFile(path.join(root, file), "utf8"));
const ledger = await readJson("src/data/project-claim-ledger.json");
const ids = new Set();

for (const project of ledger.projects) {
  if (ids.has(project.id)) issues.push(`Duplicate project id: ${project.id}`);
  ids.add(project.id);
  const date = project.reviewedOn ?? ledger.reviewedOn;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) issues.push(`${project.id}: invalid review date ${date}`);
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
}
