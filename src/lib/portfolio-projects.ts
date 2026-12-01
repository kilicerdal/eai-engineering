import claimLedger from "@/data/project-claim-ledger.json";
const projectReview = (id: string) => claimLedger.projects.find((project) => project.id === id);
const reliabilityReview = claimLedger.projects.find((project) => project.id === "agent-reliability");
const snapshotLabel = (id: string) => {
  const review = projectReview(id);
  if (!review) return "Release snapshot not established in the checked record";
  const releaseObserved = id === "agent-reliability" ? reliabilityReview?.releaseObserved : review.releaseObserved;
  return releaseObserved
    ? `Release snapshot checked ${claimLedger.reviewedOn}: ${releaseObserved}`
    : `No GitHub Release found in the checked record as of ${claimLedger.reviewedOn}`;
};

export const projects = [
  {
    name: "AI Healthcare Quality Platform",
    category: "API AUTOMATION",
    caseStudy: "/engineering/claim-twice",
    repository: "https://github.com/kilicerdal/ai-healthcare-quality-platform",
    description:
      "Claim redelivery, database deduplication, and recorded local S3/SQS simulation.",
    stack: ["Node.js", "PostgreSQL", "S3/SQS simulation"],
    status: `Pinned synthetic case · ${snapshotLabel("healthcare")}`,
  },
  {
    name: "Playwright AI Automation",
    category: "TEST FRAMEWORK",
    caseStudy: "/engineering/order-once",
    repository: "https://github.com/kilicerdal/playwright-ai-automation",
    description:
      "V5 local journey execution, PostgreSQL fault demonstrations, and reproducible evidence.",
    stack: ["Playwright", "TypeScript", "PostgreSQL"],
    status: `${projectReview("playwright")?.caseVersion.toUpperCase() ?? "Recorded"} captured case · ${snapshotLabel("playwright")}`,
  },
  {
    name: "SettlementLab",
    repository: "https://github.com/kilicerdal/settlementlab",
    category: "FINANCIAL SYSTEMS ASSURANCE",
    caseStudy: "/engineering/settlementlab",
    description:
      "Independent matching, maker/checker instruction review, shared cash and securities settlement, and local AI investigation.",
    stack: ["Python", "SQLite", "Playwright", "Local AI"],
    status: `${projectReview("settlement")?.caseVersion.toUpperCase() ?? "Recorded"} captured case · ${snapshotLabel("settlement")}`,
  },
  {
    name: "AI Agent Reliability Lab",
    category: "AI SYSTEMS ASSURANCE",
    caseStudy: "/engineering/agent-reliability-lab",
    repository: "https://github.com/kilicerdal/agent-reliability-lab",
    viewer: "https://kilicerdal.github.io/agent-reliability-lab/",
    description:
      "A synthetic incident investigator with held-out evaluation, scoped MCP tools, and an operator-approved restart.",
    stack: ["Python", "PostgreSQL", "MCP", "Next.js"],
    status: `${reliabilityReview?.caseVersion?.toUpperCase() ?? "Recorded"} recorded case · ${snapshotLabel("agent-reliability")}`,
  },
  {
    name: "AI Engineering Lab",
    category: "GENERATIVE AI",
    description:
      "An exploratory workspace for test planning, failure investigation, and model/tool experiments. No captured project case or benchmark is published here.",
    stack: ["JavaScript", "Ollama", "LLMs"],
    status: "Exploratory tools · no captured case or benchmark",
    actionHref: "/engineering/lab",
    actionLabel: "Try the existing Investigation Lab",
  },
];
