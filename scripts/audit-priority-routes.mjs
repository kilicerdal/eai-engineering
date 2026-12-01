import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const routes = [
  ["home", "/"],
  ["engineering", "/engineering"],
  ["investigation-lab", "/engineering/lab"],
];
const profiles = ["mobile", "desktop"];
const outputDir = "artifacts/homepage-performance/priority-routes";
const reports = [];
const errors = [];

await mkdir(outputDir, { recursive: true });
for (const [routeName, pathname] of routes) {
  for (const profile of profiles) {
    const output = `${outputDir}/${routeName}-${profile}.json`;
    const result = spawnSync(process.execPath, ["scripts/audit-homepage-performance.mjs", output], {
      env: { ...process.env, HOMEPAGE_AUDIT_URL: `http://127.0.0.1:${process.env.PRIORITY_AUDIT_PORT || "3042"}${pathname}`, HOMEPAGE_AUDIT_PROFILE: profile, HOMEPAGE_AUDIT_REVISION: "local" },
      stdio: "inherit",
    });
    if (result.status !== 0) {
      errors.push({ route: routeName, profile, status: result.status, error: result.error?.message ?? null });
      continue;
    }
    const report = JSON.parse(await readFile(output, "utf8"));
    reports.push({ route: routeName, profile, output, summary: report.summaries[0] });
  }
}

const status = reports.length === routes.length * profiles.length && reports.every((item) => item.summary.status === "within-target") ? "within-target" : "review-needed";
const aggregate = { generatedAt: new Date().toISOString(), status, scope: "Local Chromium lab measurements only; synthetic throttling, not field Core Web Vitals or service-level objectives.", routes: reports, errors };
const output = "artifacts/homepage-performance/priority-routes.json";
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(aggregate, null, 2));
console.log(`Priority route audit: ${reports.length}/${routes.length * profiles.length} runs completed; ${status}. Report: ${output}`);
if (errors.length) process.exitCode = 1;
