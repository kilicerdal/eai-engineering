export const engineeringArt = {
  studio: {
    title: "The Architect’s Mind",
    alt: "A dome of illuminated copper lines rises from an open architectural sketchbook.",
    caption: "The dome already stands on the page. The question is whether its lines will hold when the structure has to carry weight.",
    label: "Engineering Studio", path: "", target: "#case-studies", action: "Browse investigations",
  },
  settlement: {
    title: "The Architecture of Balance",
    alt: "Two stone arches meet at a golden sphere above still water.",
    caption: "The reflection looks perfectly balanced. A ledger can look the same way even when the wrong amount moves between accounts.",
    label: "SettlementLab", path: "/settlementlab", target: "#evidence", action: "Read the scorecard",
  },
  playwright: {
    title: "The Clockwork of Verification",
    alt: "A brass gear emerges from the construction lines on a drawing board.",
    caption: "A second turn of a gear advances a clock. A second attempt at checkout should leave the order exactly where it was.",
    label: "Checkout retries", path: "/order-once", target: "#predict", action: "Trace a retry",
  },
  healthcare: {
    title: "The Anatomy of Trust",
    alt: "A gilded anatomical heart connects to branching green glass tubes.",
    caption: "Follow the narrow connections. The moment between saving a claim and acknowledging its message is where a duplicate can enter the system.",
    label: "Claim redelivery", path: "/claim-twice", target: "#delivery", action: "Trace the message",
  },
  "agent-reliability": {
    title: "The Limits of Intelligence",
    alt: "A marble face meets a luminous image of itself in a fractured mirror.",
    caption: "The reflection is convincing even where the glass breaks. Each claim in an AI diagnosis still needs a record that supports it.",
    label: "Agent reliability", path: "/agent-reliability-lab", target: "#evidence", action: "Inspect the results",
  },
};
export type EngineeringPlate = keyof typeof engineeringArt;
