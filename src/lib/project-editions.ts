const editions: Record<string, string> = {
  "release-intelligence": "01 · Released tool · Synthetic cases",
  playwright: "02 · Released framework · Recorded checkout",
  healthcare: "03 · Local study · Recorded claim",
  settlement: "04 · Released simulator · Synthetic ledger",
  "agent-reliability": "05 · Released lab · Controlled evaluation",
  "quality-lab": "06 · Public lab · Design illustration",
  "ai-lab": "07 · Exploratory tools · No recorded run",
};
export function projectEdition(id:string) {
  return editions[id] ?? "Evidence status pending";
}
