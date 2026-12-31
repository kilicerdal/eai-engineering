const editions: Record<string, { number: string; stage: string; evidence: string }> = {
  "release-intelligence": { number: "01", stage: "Released tool", evidence: "Synthetic cases" },
  playwright: { number: "02", stage: "Released framework", evidence: "Recorded checkout" },
  healthcare: { number: "03", stage: "Local study", evidence: "Recorded claim" },
  settlement: { number: "04", stage: "Released simulator", evidence: "Synthetic ledger" },
  "agent-reliability": { number: "05", stage: "Released lab", evidence: "Controlled evaluation" },
  "quality-lab": { number: "06", stage: "Public lab", evidence: "Design illustration" },
  "ai-lab": { number: "07", stage: "Exploratory tools", evidence: "No recorded run" },
};

export function editionDetails(id: string) {
  return editions[id];
}

export function projectEdition(id: string) {
  const edition = editionDetails(id);
  return edition
    ? [edition.number, edition.stage, edition.evidence].join(" · ")
    : "Evidence status pending";
}
