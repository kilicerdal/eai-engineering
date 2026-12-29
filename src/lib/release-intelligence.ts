export const releasePath = "/engineering/release-intelligence";
export const repository = "https://github.com/kilicerdal/release-intelligence";
export const version = "v16.0.0";
export const release = repository + "/releases/tag/" + version;
export const source = (file: string) =>
  repository + "/blob/" + version + "/" + file;
export const demo = "https://kilicerdal.github.io/release-intelligence/";
export const downloads =
  repository +
  "/releases/download/" +
  version +
  "/Release-Intelligence-" +
  version;
export const brief = downloads + "-portfolio.pdf";
export const releaseProject = {
  id: "release-intelligence",
  group: "Quality Engineering",
  title: "Release Intelligence",
  href: releasePath,
  repository,
  version,
  visibility: "Independent project · Public repository",
  detail:
    "Check whether a change ran the required tests and whether those tests could catch a broken customer promise.",
} as const;
