import { readFile, access } from "node:fs/promises";
import { readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const ledger = JSON.parse(await readFile(path.join(root, "src/data/project-claim-ledger.json"), "utf8"));
const workbench = await readFile(path.join(root, "src/components/engineering/ProjectTrustWorkbench.tsx"), "utf8");
const sources = [ledger.projects.map((project) => project.evidence).filter(Boolean), [...workbench.matchAll(/href:\s*["']([^"']+)["']/g)].map((match) => match[1])].flat();
const local = new Set(sources.filter((href) => href.startsWith("/")));
const external = new Set(sources.filter((href) => /^https?:\/\//.test(href)));
const issues = [];
async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(target);
    return /\.(tsx?|jsx?)$/.test(entry.name) ? [target] : [];
  }));
  return nested.flat();
}
const appSources = (await sourceFiles(path.join(root, "src/app"))).concat(await sourceFiles(path.join(root, "src/components")));
for (const href of local) {
  const pathname = href.split("#")[0];
  if (pathname.startsWith("/evidence/")) {
    try { await access(path.join(root, "public", pathname.slice(1))); } catch { issues.push(`Missing local evidence: ${href}`); }
  } else if (pathname.startsWith("/engineering")) {
    const pagePath = path.join(root, "src/app", pathname.replace(/^\//, ""), "page.tsx");
    try { await access(pagePath); } catch { issues.push(`Missing local route: ${href}`); }
    const anchor = href.split("#")[1];
    if (anchor) {
      const candidates = await Promise.all(appSources.map((file) => readFile(file, "utf8")));
      if (!candidates.some((source) => source.includes(`id="${anchor}"`) || source.includes(`id='${anchor}'`))) issues.push(`Anchor not declared in application source: ${href}`);
    }
  }
}
for (const href of external) {
  try { new URL(href); } catch { issues.push(`Malformed external URL: ${href}`); }
}

if (process.argv.includes("--network")) {
  for (const href of external) {
    try {
      const response = await fetch(href, { method: "HEAD", signal: AbortSignal.timeout(8000), redirect: "follow" });
      if ([404, 410].includes(response.status)) issues.push(`External link returned ${response.status}: ${href}`);
      else if (!response.ok) console.warn(`External link needs manual review (${response.status}): ${href}`);
    } catch (error) {
      console.warn(`External link could not be confirmed; review manually: ${href} (${error.message})`);
    }
  }
} else {
  console.log("External URLs were syntax-checked only. Use --network for a best-effort HTTP check.");
}

if (issues.length) {
  console.error(`Engineering link audit failed (${issues.length}):\n- ${issues.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`Engineering link audit passed: ${local.size} local links and ${external.size} external URLs inspected.`);
}
