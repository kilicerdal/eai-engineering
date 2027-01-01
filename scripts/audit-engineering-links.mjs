import { readFile, access, readdir, stat, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const issues = [];
const sourceRoots = [
  "src/app",
  "src/components",
  "src/lib/main-showcase.ts",
  "src/lib/portfolio-projects.ts",
  "src/data/project-claim-ledger.json",
];

async function collectFiles(target) {
  const absolute = path.join(root, target);
  try {
    const info = await stat(absolute);
    if (info.isFile()) return [absolute];
  } catch {
    issues.push(`Missing audit source: ${target}`);
    return [];
  }
  const entries = await readdir(absolute, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => collectFiles(path.relative(root, path.join(absolute, entry.name)))));
  return nested.flat().filter((file) => /\.(tsx?|jsx?|json)$/.test(file));
}
async function collectRenderedHtml(directory) {
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    const nested = await Promise.all(entries.map((entry) => {
      const target = path.join(directory, entry.name);
      return entry.isDirectory() ? collectRenderedHtml(target) : entry.name.endsWith(".html") ? [target] : [];
    }));
    return nested.flat();
  } catch {
    return [];
  }
}

const files = (await Promise.all(sourceRoots.map(collectFiles))).flat();
const sourceEntries = await Promise.all(files.map(async (file) => [file, await readFile(file, "utf8")]));
const allSource = sourceEntries.map(([, text]) => text).join("\n");
const local = new Set();
// Also check the plates loaded from CSS backgrounds and responsive sources.
const collectPlates = text => {
  for (const [asset] of text.matchAll(/\/atelier\/[\w.-]+\.(?:webp|svg)\b/g)) local.add(asset);
};
collectPlates(allSource);
const src = path.join(root, "src");
for (const file of await readdir(src, { recursive: true })) {
  if (file.endsWith(".css")) collectPlates(await readFile(path.join(src, file), "utf8"));
}
const external = new Set();
const sourceReferences = new Map();
for (const [file, text] of sourceEntries) {
  for (const match of text.matchAll(/(?:href|src)\s*(?:=|:)\s*["']([^"']+)["']/g)) {
    const href = match[1];
    const following = text.slice(match.index + match[0].length).trimStart();
    if (following.startsWith("+")) continue;
    if (href.startsWith("/") && !href.includes("${") && !href.includes("[")) local.add(href);
    else if (/^https?:\/\//.test(href)) {
      external.add(href);
      const references = sourceReferences.get(href) ?? [];
      references.push({ file: path.relative(root, file), line: text.slice(0, match.index).split("\n").length });
      sourceReferences.set(href, references);
    }
  }
}
const renderedFiles = await collectRenderedHtml(path.join(root, ".next/server/app"));
const renderedEntries = await Promise.all(renderedFiles.map(async (file) => [file, await readFile(file, "utf8")]));
const renderedIds = new Set();
for (const [, html] of renderedEntries) {
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) renderedIds.add(match[1]);
  for (const tag of html.matchAll(/<(?:a|link|area|iframe|source|img|video|audio)\b[^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
      const href = attr[1].replaceAll("&amp;", "&").replaceAll("&#x27;", "'");
      if (href.startsWith("https://www.eai.engineering/")) local.add(href.slice("https://www.eai.engineering".length));
      else if (href.startsWith("/") && !href.startsWith("/_next/") && !href.startsWith("/api/") && href !== "/_not-found") local.add(href);
      else if (/^https?:\/\//.test(href)) external.add(href);
    }
  }
}

const routeSource = path.join(root, "src/app");
const routeFiles = new Set((await collectFiles("src/app")).map((file) => path.relative(routeSource, file).replaceAll(path.sep, "/")));
let generatedRoutes;
try {
  const manifest = JSON.parse(await readFile(path.join(root, ".next/prerender-manifest.json"), "utf8"));
  generatedRoutes = new Set(Object.keys(manifest.routes));
} catch {
  console.warn("Built dynamic-route registry was not found; concrete dynamic slugs will be checked after the next production build.");
}
const declaredIds = new Set([...allSource.matchAll(/\bid\s*=\s*(?:["']([^"']+)["']|\{[^}]*?["']([^"']+)["'])/g)].map((match) => match[1] ?? match[2]));
function findRoute(pathname) {
  const requested = pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return [...routeFiles].some((file) => {
    if (!file.endsWith("/page.tsx") && file !== "page.tsx") return false;
    const pattern = file.replace(/\/page\.tsx$/, "").replace(/^page\.tsx$/, "").split("/").filter(Boolean);
    let requestIndex = 0;
    for (const part of pattern) {
      if (/^\[\.\.\..+\]$/.test(part)) return requestIndex < requested.length;
      if (/^\[.+\]$/.test(part)) {
        if (requestIndex >= requested.length) return false;
      } else if (part !== requested[requestIndex]) return false;
      requestIndex++;
    }
    return requestIndex === requested.length;
  }) ? [...routeFiles].find((file) => {
    if (!file.endsWith("/page.tsx") && file !== "page.tsx") return false;
    const pattern = file.replace(/\/page\.tsx$/, "").replace(/^page\.tsx$/, "").split("/").filter(Boolean);
    if (pattern.length !== requested.length) return false;
    return pattern.every((part, index) => /^\[.+\]$/.test(part) || part === requested[index]);
  }) : undefined;
}
for (const href of local) {
  const [pathname, fragment] = href.split("#", 2);
  const route = pathname.split("?")[0] || "/";
  if (route === "/_not-found") continue;
  if (/^\/(atelier|collection|evidence|images|media|fonts|downloads|examples)\//.test(route)) {
    try { await access(path.join(root, "public", route.slice(1))); } catch { issues.push(`Missing local public asset: ${href}`); }
  } else if (["/favicon.ico", "/icon.png"].includes(route)) {
    try { await access(path.join(root, "src/app", route.slice(1))); } catch { issues.push(`Missing app icon asset: ${href}`); }
  } else if (route.startsWith("/")) {
    const matchedRoute = findRoute(route);
    if (!matchedRoute) issues.push(`Missing local route: ${href}`);
    const hasDynamicSegment = Boolean(matchedRoute?.includes("/["));
    if (hasDynamicSegment && generatedRoutes && !generatedRoutes.has(route.replace(/\/$/, ""))) {
      issues.push(`Dynamic route has no generated content record: ${href}`);
    }
    const dynamicAnchorExists = allSource.includes("id={id}") && allSource.includes(`'${fragment}'`);
    if (fragment && !hasDynamicSegment && !declaredIds.has(fragment) && !renderedIds.has(fragment) && !dynamicAnchorExists) issues.push(`Anchor not declared in audited application or rendered source: ${href}`);
  }
}
for (const href of external) {
  try { new URL(href); } catch { issues.push(`Malformed external URL: ${href}`); }
}

const showcase = await readFile(path.join(root, "src/lib/main-showcase.ts"), "utf8");
if (/\bvideo\s*:\s*["'][^"']*refs\/heads\//.test(showcase)) {
  issues.push("Showcase video URL follows a moving branch; pin it to an immutable commit or release.");
}

if (process.argv.includes("--network")) {
  const queue = [...external];
  const results = { checked: 0, healthy: 0, redirects: 0, review: 0, unreachable: 0, broken: 0 };
  const linkRecords = [];
  const worker = async () => {
    while (queue.length) {
      const href = queue.pop();
      if (!href) return;
      try {
        let response = await fetch(href, { method: "HEAD", signal: AbortSignal.timeout(6000), redirect: "follow" });
        if ([405, 501].includes(response.status)) {
          response = await fetch(href, { method: "GET", headers: { Range: "bytes=0-0" }, signal: AbortSignal.timeout(6000), redirect: "follow" });
          await response.body?.cancel();
        }
        results.checked++;
        const record = { url: href, httpStatus: response.status, finalUrl: response.url, redirected: response.redirected, sourceReferences: sourceReferences.get(href) ?? [] };
        if ([404, 410].includes(response.status)) {
          issues.push(`External link returned ${response.status}: ${href}`);
          results.broken++;
          record.status = "broken";
        } else if (!response.ok) {
          console.warn(`External link needs manual review (${response.status}): ${href}`);
          results.review++;
          record.status = "manual-review";
        } else {
          results.healthy++;
          if (response.redirected) results.redirects++;
          record.status = response.redirected ? "redirected" : "reachable";
        }
        linkRecords.push(record);
      } catch (error) {
        results.checked++;
        results.unreachable++;
        console.warn(`External link could not be confirmed; review manually: ${href} (${error.message})`);
        linkRecords.push({ url: href, status: "unreachable", error: error.message, sourceReferences: sourceReferences.get(href) ?? [] });
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(10, queue.length) }, worker));
  const reportPath = process.env.ENGINEERING_LINK_REPORT || "artifacts/site-link-review/latest.json";
  await mkdir(path.dirname(path.join(root, reportPath)), { recursive: true });
  await writeFile(path.join(root, reportPath), JSON.stringify({ generatedAt: new Date().toISOString(), scope: "All routes and sources in this site-wide audit; HTTP success is a reachability signal, not editorial verification.", totals: results, localIssueCount: issues.length, localIssues: issues, externalLinks: linkRecords.sort((a, b) => a.url.localeCompare(b.url)) }, null, 2));
  console.log(`Detailed link review saved to ${reportPath}.`);
  console.log(`External link check: ${results.checked} checked · ${results.healthy} reachable · ${results.redirects} redirected · ${results.review} need review · ${results.unreachable} unreachable.`);
} else {
  console.log("External URLs were syntax-checked only. Use --network for a best-effort HTTP check.");
}

if (issues.length) {
  console.error(`Engineering link audit failed (${issues.length}):\n- ${issues.join("\n- ")}`);
  process.exitCode = 1;
} else {
  const dynamicCheck = generatedRoutes ? `; ${[...local].filter((href) => findRoute(href.split("#")[0].split("?")[0] || "/")?.includes("/[" )).length} concrete dynamic paths checked against generated content` : "; dynamic slug membership deferred until a production build";
  console.log(`Site link audit passed: ${local.size} local routes/assets and ${external.size} external URLs inspected across ${files.length} source files and ${renderedFiles.length} rendered pages${dynamicCheck}.`);
}
