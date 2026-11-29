import claimLedger from "@/data/project-claim-ledger.json";
const reliabilityReview = claimLedger.projects.find((project) => project.id === "agent-reliability");

export const projects = [
  {
    name: "AI Healthcare Quality Platform",
    category: "API AUTOMATION",
    caseStudy: "/engineering/claim-twice",
    repository: "https://github.com/kilicerdal/ai-healthcare-quality-platform",
    description:
      "Claim redelivery, database deduplication, and recorded local S3/SQS simulation.",
    stack: ["Node.js", "PostgreSQL", "S3/SQS simulation"],
    status: "Recorded local case · Public CI",
  },
  {
    name: "Playwright AI Automation",
    category: "TEST FRAMEWORK",
    caseStudy: "/engineering/order-once",
    repository: "https://github.com/kilicerdal/playwright-ai-automation",
    description:
      "V5 local journey execution, PostgreSQL fault demonstrations, and reproducible evidence.",
    stack: ["Playwright", "TypeScript", "PostgreSQL"],
    status: "V5 released · Verified locally",
  },
  {
    name: "SettlementLab",
    repository: "https://github.com/kilicerdal/settlementlab",
    category: "FINANCIAL SYSTEMS ASSURANCE",
    caseStudy: "/engineering/settlementlab",
    description:
      "Independent matching, maker/checker instruction review, shared cash and securities settlement, and local AI investigation.",
    stack: ["Python", "SQLite", "Playwright", "Local AI"],
    status: "V3.0 · Verified showcase release",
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
    status: `${reliabilityReview?.releaseObserved?.toUpperCase() ?? "V4.2.0"} · Recorded public viewer`,
  },
  {
    name: "AI Engineering Lab",
    category: "GENERATIVE AI",
    description:
      "Experiments with local models, intelligent agents, and tool integration.",
    stack: ["JavaScript", "Ollama", "LLMs"],
    status: "Active Development",
  },
];
