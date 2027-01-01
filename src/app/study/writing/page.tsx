"use client";

import WritingWorkbench from "@/components/WritingWorkbench";
import WritingReviewEvidence, {type ReviewEvidence} from "@/components/WritingReviewEvidence";
import {writingReviews,writingReviewPrompt,reviewCapacity,type WritingBrief} from "@/lib/writing-workbench";
import StudyGuide from "@/components/StudyGuide";
import { useCallback, useEffect, useRef, useState } from "react";
import { readStudyStream, retryDelaySeconds } from "@/lib/study-stream";
import { writeStudyCopy } from "@/lib/study-safe-storage";
import StudyNavigation from "@/components/StudyNavigation";
import "../workspaces.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";


const STORAGE_KEY = "eai-writing-studio-v1";

const prompts = [
  {
    label: "Argumentative Essay",
    description: "Develop a clear claim supported by evidence.",
    template:
      "Introduction\n\nThesis Statement:\n\nBody Paragraph 1 — Main Argument\n\nBody Paragraph 2 — Supporting Evidence\n\nBody Paragraph 3 — Counterargument\n\nConclusion\n",
  },
  {
    label: "Research Paper",
    description: "Organize a research question, evidence, and analysis.",
    template:
      "Research Question:\n\nIntroduction\n\nLiterature Review\n\nMethodology / Approach\n\nAnalysis\n\nConclusion\n\nReferences\n",
  },
  {
    label: "Literary Analysis",
    description: "Analyze themes, characters, and textual evidence.",
    template:
      "Title / Author:\n\nCentral Argument:\n\nIntroduction\n\nClose Reading — Passage 1\n\nClose Reading — Passage 2\n\nInterpretation\n\nConclusion\n",
  },
  {
    label: "Personal Statement",
    description: "Tell a compelling story about your experiences.",
    template:
      "Opening / Personal Story\n\nChallenge or Turning Point\n\nWhat I Learned\n\nHow I Grew\n\nFuture Goals\n",
  },
];

const CHAT_STORAGE_KEY = "eai-writing-chat-v1";



const ESSAY_SCORE_CATEGORIES = [
  "Thesis Strength",
  "Grammar and Clarity",
  "Organization and Structure",
  "Evidence and Reasoning",
] as const;


function standardizeEssayScoreHeadings(feedback: string): string {
  const categories = [
    "Thesis Strength",
    "Grammar and Clarity",
    "Organization and Structure",
    "Evidence and Reasoning",
  ];

  let result = feedback;

  for (const category of categories) {
    result = result.replace(
      /^#{1,6}\s*\*{0,2}([^\n]+?)\*{0,2}\s*$/gm,
      (line, heading: string) => {
        const cleaned = heading.replace(/\*+$/g, "").trim();

        const match = cleaned.match(
          /^(.+?):\s*(?:Score:\s*)?(\d+(?:\.\d+)?)\s*\/\s*10$/i
        );

        if (!match) return line;

        if (match[1].trim().toLowerCase() !== category.toLowerCase()) {
          return line;
        }

        return `## ${category}\nScore: ${match[2]}/10`;
      }
    );
  }

  return result;
}

function parseEssayScores(feedback: string) {
  feedback = standardizeEssayScoreHeadings(feedback);
  const primary = feedback.split(
    /^# Detailed Section Analysis\s*$/m
  )[0];

  const scores = ESSAY_SCORE_CATEGORIES.map((category) => {
    const escaped = category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    // Accept Markdown headings, bold headings, and inline scores.
    const pattern = new RegExp(
      "(?:^|\\n)\\s*(?:#{1,4}\\s*)?(?:\\*\\*)?" +
      escaped +
      "(?:\\*\\*)?\\s*[:\\-]?\\s*" +
      "(?:\\*\\*)?Score\\s*:\\s*" +
      "(\\d+(?:\\.\\d+)?)\\s*/\\s*10",
      "i"
    );

    const match = primary.match(pattern);

    if (!match) {
      // Also support scores on the line after the heading.
      const heading = new RegExp(
        "(?:^|\\n)\\s*(?:#{1,4}\\s*)?(?:\\*\\*)?" +
        escaped +
        "(?:\\*\\*)?\\s*$",
        "im"
      );

      const headingMatch = heading.exec(primary);

      if (!headingMatch) return null;

      const section = primary.slice(
        headingMatch.index + headingMatch[0].length
      ).split(/\n\s*(?:#{1,4}\s+|\*\*)/)[0];

      const scoreMatch = section.match(
        /\bScore\s*:\s*(\d+(?:\.\d+)?)\s*\/\s*10\b/i
      );

      if (!scoreMatch) return null;

      const value = Number(scoreMatch[1]);

      return Number.isFinite(value) && value >= 0 && value <= 10
        ? value
        : null;
    }

    const value = Number(match[1]);

    return Number.isFinite(value) && value >= 0 && value <= 10
      ? value
      : null;
  });

  if (scores.some((score) => score === null)) {
    return null;
  }

  const values = scores as number[];

  return {
    scores: values,
    overall: Math.round(
      values.reduce((sum, value) => sum + value, 0) * 2.5
    ),
  };
}

function normalizeEssayEvaluation(feedback: string): string {
  feedback = standardizeEssayScoreHeadings(feedback);
  const parsed = parseEssayScores(feedback);

  if (!parsed) return feedback;

  const correctScore = `${parsed.overall}/100`;

  const separator = "\n# Detailed Section Analysis";
  const separatorIndex = feedback.indexOf(separator);

  const primary =
    separatorIndex >= 0
      ? feedback.slice(0, separatorIndex)
      : feedback;

  const details =
    separatorIndex >= 0
      ? feedback.slice(separatorIndex)
      : "";

  // Replace the entire overall-score section, including
  // any conflicting score originally generated by the AI.
  const headingPattern = /^#{1,3}\s*Overall Score\s*$/im;
  const headingMatch = headingPattern.exec(primary);

  let normalized: string;

  if (headingMatch) {
    const headingStart = headingMatch.index;
    const afterHeading =
      headingStart + headingMatch[0].length;

    const remaining = primary.slice(afterHeading);
    const nextHeading = /\n#{1,3}\s+/.exec(remaining);

    const sectionEnd = nextHeading
      ? afterHeading + nextHeading.index
      : primary.length;

    normalized =
      primary.slice(0, headingStart) +
      `## Overall Score\n\nOverall Score: ${correctScore}\n\n` +
      primary.slice(sectionEnd).trimStart();
  } else {
    normalized =
      `## Overall Score\n\nOverall Score: ${correctScore}\n\n` +
      primary;
  }

  return normalized + details;
}

function EssayScoreDashboard({ feedback }: { feedback: string }) {
  const parsed = parseEssayScores(feedback);
  if (!parsed) return null;

  const validScores = parsed.scores;
  const overall = parsed.overall;
  const categories = ESSAY_SCORE_CATEGORIES.map((label) => ({ label }));

  return (
    <section className="mb-5 rounded-xl border border-cyan-400/30 bg-[#0c1424] p-5">
      <h3 className="text-sm font-bold text-cyan-300">
        AI Essay Evaluation Dashboard
      </h3>

      <div className="mt-4 flex items-end gap-2">
        <span className="text-5xl font-bold text-white">{overall}</span>
        <span className="pb-1 text-lg text-slate-400">/100</span>
      </div>

      <p className="mt-2 text-xs text-amber-200">
        AI estimate, not an official grade. Calculated from four equally weighted categories; the AI-generated written score may differ.
      </p>

      <div className="mt-6 space-y-4">
        {categories.map((category, index) => (
          <div key={category.label}>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-300">{category.label}</span>
              <span className="font-semibold text-cyan-300">
                {validScores[index]}/10
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-cyan-400"
                style={{ width: `${validScores[index] * 10}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type WritingMessage = {role: "user" | "assistant"; content: string; essayTitle?: string; evidence?: ReviewEvidence};

export default function WritingStudioPage() {
  const editor = useRef<HTMLTextAreaElement>(null);
  const [brief,setBrief]=useState<WritingBrief>({audience:"",purpose:"",boundaries:"",commentOnly:false});
  const [selection,setSelection]=useState({start:0,end:0});
  const [reviewScope,setReviewScope]=useState("opening");
  const [focusMode,setFocusMode]=useState(false),[templatesOpen,setTemplatesOpen]=useState(false);
  function returnToEditor(){editor.current?.focus();editor.current?.scrollIntoView({block:"center",behavior:"smooth"});}
  useEffect(()=>{if(!focusMode)return;const escape=(event:KeyboardEvent)=>{if(event.key==="Escape"){setFocusMode(false);requestAnimationFrame(()=>document.getElementById("writing-focus-toggle")?.focus());}};window.addEventListener("keydown",escape);return()=>window.removeEventListener("keydown",escape);},[focusMode]);
  const [specialistReview,setSpecialistReview]=useState<string>("Evidence and claim review");
  function handleRecheck(criticism:string){void requestFeedback(`Recheck current revision against this earlier criticism: ${criticism}`);}
  function locateQuote(quote:string){const at=content.indexOf(quote);if(at<0)return;editor.current?.focus();editor.current?.setSelectionRange(at,at+quote.length);setSelection({start:at,end:at+quote.length});editor.current?.scrollIntoView({block:"center",behavior:"smooth"});}
  const [title, setTitle] = useState("Untitled Essay");
  const [content, setContent] = useState("");
  const [ready, setReady] = useState(false);
  const [savedAt, setSavedAt] = useState("");
  const essayCopy = useRef<string | null>(null);
  const feedbackCopy = useRef<string | null>(null);
  const essayPaused = useRef(false);
  const feedbackPaused = useRef(false);
  const [essayWarning, setEssayWarning] = useState("");
  const [feedbackWarning, setFeedbackWarning] = useState("");
  const [streamingAnswer, setStreamingAnswer] = useState("");
  const [chatReady, setChatReady] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [retryUntil, setRetryUntil] = useState(0);
  const [retrySeconds, setRetrySeconds] = useState(0);
  const [followUp, setFollowUp] = useState("");
  const [chatHistory, setChatHistory] = useState<WritingMessage[]>([]);
  function resetConversation(){setChatHistory([]);setStreamingAnswer("");setAiError("");setFollowUp("");}




  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(CHAT_STORAGE_KEY);

        feedbackCopy.current = saved;
        if (saved !== null) {
          const parsed: unknown = JSON.parse(saved);

          if (!Array.isArray(parsed)) throw new Error("Unreadable feedback");
          {
            const valid = parsed.filter(
              (item): item is WritingMessage =>
                typeof item === "object" &&
                item !== null &&
                (item.role === "user" || item.role === "assistant") &&
                typeof item.content === "string" &&
                (item.essayTitle === undefined || typeof item.essayTitle === "string")
            );

            if (valid.length !== parsed.length) throw new Error("Incomplete feedback history");
            setChatHistory(valid.slice(-20));
          }
        }
      } catch {
        feedbackPaused.current = true;
        setFeedbackWarning("Saved feedback could not be opened. Copy any new feedback before leaving.");
      }

      setChatReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        essayCopy.current = saved;
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (!parsed || Array.isArray(parsed) || typeof parsed !== "object" ||
              !(typeof parsed.title === "string" || typeof parsed.content === "string") ||
              (parsed.title !== undefined && typeof parsed.title !== "string") ||
              (parsed.content !== undefined && typeof parsed.content !== "string")) throw new Error("Unreadable essay");
          setTitle(parsed.title ?? "Untitled Essay");
          setContent(parsed.content ?? "");
        }
      } catch {
        essayPaused.current = true;
        setEssayWarning("Your saved essay could not be opened. Download any new writing before leaving.");
      }

      setReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready || essayPaused.current || (!essayCopy.current && !content.trim() && title==="Untitled Essay")) return;
    if (essayCopy.current === JSON.stringify({ title, content })) return;
    try {
      essayCopy.current = writeStudyCopy(localStorage, STORAGE_KEY, essayCopy.current, { title, content });
      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      queueMicrotask(() => setSavedAt(time));
    } catch {
      essayPaused.current = true;
      queueMicrotask(() => setEssayWarning("Browser saving paused. Storage is unavailable or another tab changed the saved essay. Download this draft before reloading."));
    }
  }, [title, content, ready]);

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  const characterCount = content.length;


  useEffect(() => {
    if (!chatReady || feedbackPaused.current) return;
    try {
      feedbackCopy.current = writeStudyCopy(localStorage, CHAT_STORAGE_KEY, feedbackCopy.current, chatHistory.slice(-20));
    } catch {
      feedbackPaused.current = true;
      queueMicrotask(() => setFeedbackWarning("Feedback saving paused. Copy this tab’s feedback before reloading."));
    }
  }, [chatHistory, chatReady]);


  useEffect(() => {
    if (!retryUntil) return;

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.ceil((retryUntil - Date.now()) / 1000)
      );

      setRetrySeconds(remaining);

      if (remaining === 0) {
        setRetryUntil(0);
      }
    };

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, [retryUntil]);

  const handleAIRateLimit = useCallback((response: Response): never => {
    if (response.status === 429) {
      const waitSeconds = retryDelaySeconds(response.headers);
      if (waitSeconds) {
        setRetrySeconds(waitSeconds);
        setRetryUntil(Date.now() + waitSeconds * 1000);
      }
      throw new Error(waitSeconds === null
        ? "AI request limit reached. Please try again later."
        : "AI request limit reached. Your draft and feedback remain available.");
    }

    throw new Error(`AI request failed (HTTP ${response.status}).`);
  }, []);

  async function analyzeFullEssay() {
    const essay = content.trim();

    if (!essay || aiLoading || retrySeconds > 0) return;

    const chunkSize = 1700;
    const chunks: string[] = [];

    for (let start = 0; start < essay.length; start += chunkSize) {
      chunks.push(essay.slice(start, start + chunkSize));
    }

    if (chunks.length > 8) {
      setAiError("Full essay analysis currently supports up to 13,600 characters.");
      return;
    }

    setAiLoading(true);
    setAiError("");

    setStreamingAnswer("");
    const collected: string[] = [];

    try {
      for (let i = 0; i < chunks.length; i++) {
        const message =
          `Analyze section ${i + 1} of ${chunks.length} of an academic essay. ` +
          "Evaluate thesis, clarity, structure, evidence, and reasoning. " +
          "Identify strengths and specific improvements. " +
          "Do not assign an overall essay score from this section alone.\n\n" +
          writingReviewPrompt("Paragraph roles and structure",chunks[i],brief,`Section ${i+1} of ${chunks.length}`);

        const response = await fetch("/api/study/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subject: "writing",
            message,
            history: [],
          }),
        });

        if (!response.ok) {
          handleAIRateLimit(response);
        }

        const answer = await readStudyStream(response, () => {}, true);

        collected.push(`## Essay Section ${i + 1}\n\n${answer}`);
      }


      // Combine section feedback into one unified evaluation.
      // Limit the synthesis input to the backend's 3,000-character cap.
      const sectionSummary = collected
        .map((section, index) =>
          `Section ${index + 1}: ${section.slice(0, 240)}`
        )
        .join("\n\n");

      const synthesisPrompt = [
        "Create a unified academic essay evaluation from the section feedback.",
        "The feedback covers the essay in sequential sections.",
        "Evaluate the essay as a whole, but do not claim to have read",
        "the original essay beyond the supplied section feedback.",
        "Use these exact Markdown headings:",
        "## Overall Score",
        "## Thesis Strength",
        "Score: X/10",
        "## Grammar and Clarity",
        "Score: X/10",
        "## Organization and Structure",
        "Score: X/10",
        "## Evidence and Reasoning",
        "Score: X/10",
        "## Top 3 Improvements",
        "Use equal weighting for all four category scores.",
        "Overall score = sum of four category scores multiplied by 2.5.",
        "Explain strengths, weaknesses, and actionable improvements.",
        "Classify priorities as Required before sharing, Useful refinement, or Optional polish.",
        `Audience: ${brief.audience}. Purpose: ${brief.purpose}. Preserve: ${brief.boundaries}.`,
        brief.commentOnly ? "Comment only; do not provide replacement prose." : "For any rewrite explain why and flag changes of meaning.",
        "Do not invent citations or evidence.",
        "",
        sectionSummary,
      ].join("\n").slice(0, 2900);

      const synthesisResponse = await fetch("/api/study/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: "writing",
          message: synthesisPrompt,
          history: [],
        }),
      });

      if (!synthesisResponse.ok) {
        handleAIRateLimit(synthesisResponse);
      }

      const unifiedFeedback = await readStudyStream(synthesisResponse, setStreamingAnswer, true);

      setChatHistory((previous) => [
        ...previous,
        {
          role: "user" as const,
          content: `Analyze my full essay (${chunks.length} sections).`,
        },
        {
          role: "assistant" as const,
          essayTitle: title.trim() || "Untitled Essay",
          evidence:{id:crypto.randomUUID(),title,text:essay,location:`Full essay · ${chunks.length} sections; synthesis based on section feedback`,createdAt:Date.now()},
          content:
            "# Unified Full-Essay Evaluation\n\n" +
            normalizeEssayEvaluation(unifiedFeedback) +
            "\n\n---\n\n# Detailed Section Analysis\n\n" +
            collected.join("\n\n---\n\n"),
        },
      ].slice(-20));
    } catch (error) {
      setAiError(
        error instanceof Error ? error.message : "Essay analysis failed."
      );
    } finally {
      setAiLoading(false);
    }
  }



  const latestValidEvaluation = [...chatHistory]
    .reverse()
    .find(
      (message) =>
        message.role === "assistant" &&
        parseEssayScores(message.content) !== null
    );

  const evaluatedTitle = latestValidEvaluation?.essayTitle || "Essay title not recorded";

  function downloadPDFReport() {
    const evaluation = latestValidEvaluation;

    if (!evaluation) return;

    const escapeHTML = (value: string) =>
      value.replace(/[&<>"']/g, (character) => {
        const entities: Record<string, string> = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };
        return entities[character];
      });

    const reportTitle = evaluatedTitle;
    const reportText = evaluation.content;

    const parsed = parseEssayScores(reportText);
    if (!parsed) return;

    const overall = parsed.overall;

    const scores = ESSAY_SCORE_CATEGORIES.map((category, index) => ({
      category,
      value: parsed.scores[index],
    }));

    const scoreRows = scores
      .map(
        (item) => `
          <div class="score-row">
            <span>${escapeHTML(item.category)}</span>
            <strong>${item.value === null ? "Not available" : `${item.value}/10`}</strong>
          </div>
        `
      )
      .join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHTML(reportTitle)} - dAI Evaluation</title>
<style>
  @page { size: A4; margin: 18mm; }
  * { box-sizing: border-box; }
  body {
    font-family: Arial, Helvetica, sans-serif;
    color: #172033;
    margin: 0;
    line-height: 1.6;
  }
  .header {
    background: #10213b;
    color: white;
    padding: 26px;
    border-radius: 10px;
    margin-bottom: 24px;
  }
  .brand {
    color: #75e1ed;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 2px;
  }
  h1 { font-size: 25px; margin: 12px 0 5px; }
  .subtitle { font-size: 13px; color: #cbd5e1; }
  .overall {
    background: #edf9fc;
    border: 1px solid #c3e8ef;
    padding: 20px;
    border-radius: 10px;
    margin-bottom: 22px;
  }
  .overall strong { font-size: 34px; color: #086f83; }
  .score-row {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid #e5e7eb;
    padding: 11px 0;
    gap: 20px;
  }
  .score-row strong { white-space: nowrap; }
  h2 { font-size: 18px; margin-top: 28px; }
  .feedback {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-size: 12px;
    line-height: 1.75;
  }
  .note {
    margin-top: 28px;
    border-top: 1px solid #e5e7eb;
    padding-top: 12px;
    font-size: 10px;
    color: #64748b;
  }
  @media print {
    .header, .overall {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .score-row { break-inside: avoid; }
  }

  /* V2.6 PROFESSIONAL PDF */
  @media print {
    body {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }

  body {
    font-size: 12px;
    line-height: 1.75;
    letter-spacing: 0.1px;
  }

  h1, h2, h3 {
    line-height: 1.35;
    break-after: avoid;
  }

  h2 {
    font-size: 17px;
    color: #10213b;
    margin-top: 24px;
    margin-bottom: 10px;
  }

  h3 {
    font-size: 14px;
    color: #086f83;
    margin-top: 18px;
    margin-bottom: 8px;
  }

  p {
    margin: 8px 0 12px;
    orphans: 3;
    widows: 3;
  }

  .header, .overall, .score-row {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .score-row {
    padding: 10px 0;
    font-size: 12px;
  }

  .overall {
    box-shadow: none;
    margin-top: 12px;
  }

  .header {
    padding: 28px;
  }

  strong {
    font-weight: 700;
  }

  @page {
    size: A4;
    margin: 18mm;
  }
</style>
</head>
<body>
  <div class="header">
    <div class="brand">dAI LEARNING STUDIO</div>
    <h1>Academic Writing Evaluation</h1>
    <div class="subtitle">${escapeHTML(reportTitle)}</div>
    <div class="subtitle">Generated ${escapeHTML(new Date().toLocaleString())}</div>
  </div>

  <div class="overall">
    <div>OVERALL ESSAY SCORE</div>
    <strong>${overall === null ? "N/A" : `${overall}/100`}</strong>
    <div>Calculated from four equally weighted categories when available.</div>
  </div>

  <h2>Evaluation Categories</h2>
  ${scoreRows}

  <h2>Detailed AI Feedback</h2>
  <div class="feedback">${escapeHTML(reportText)}</div>

  <div class="note">
    dAI Learning Studio | AI-generated educational feedback.
    This report is not an official academic grade.
  </div>
</body>
</html>`;

    const reportWindow = window.open("", "_blank");

    if (!reportWindow) {
      window.alert("Please allow pop-ups to generate the PDF report.");
      return;
    }

    reportWindow.document.open();
    reportWindow.document.write(html);
    reportWindow.addEventListener("load", () => {
      reportWindow.focus();
      reportWindow.print();
    }, {once:true});
    reportWindow.document.close();
  }

  function downloadEvaluationReport() {
    const latestEvaluation = latestValidEvaluation;

    if (!latestEvaluation) return;
    const parsed = parseEssayScores(latestEvaluation.content);
    if (!parsed) return;


    const report = [
      "dAI LEARNING STUDIO",
      "ACADEMIC WRITING STUDIO",
      "ESSAY EVALUATION REPORT",
      "========================================",
      "",
      `Essay Title: ${evaluatedTitle}`,
      `Generated: ${new Date().toLocaleString()}`,
      "",
      "IMPORTANT: AI-generated educational feedback, not an official grade.",
      "",
      "========================================",
      "EVALUATION",
      "========================================",
      "",
      `Calculated Overall Score: ${parsed.overall}/100`,
      ...ESSAY_SCORE_CATEGORIES.map(
        (category, index) =>
          `${category}: ${parsed.scores[index]}/10`
      ),
      "",
      "Original AI feedback follows. Its written score may differ.",
      "",
      latestEvaluation.content,
      "",
      "========================================",
      "END OF REPORT",
    ].join("\n");

    const blob = new Blob([report], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const safeTitle = (latestEvaluation.essayTitle || "essay")
      .replace(/[^a-z0-9-_]+/gi, "-")
      .slice(0, 60);

    link.href = url;
    link.download = `${safeTitle}-evaluation.txt`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const requestFeedback = useCallback(async (action: string, isFollowUp = false) => {
    if (!content.trim()) {
      setAiError("Write something in the editor before requesting feedback.");
      return;
    }

    if (aiLoading || retrySeconds > 0) return;

    setAiLoading(true);
    setAiError("");
    setStreamingAnswer("");

    // Leave room for the complete 2,600-character excerpt within the API limit.
    const instructions = action === "Evaluate My Essay"
      ? "Use a ## heading and Score: X/10 for each: Thesis Strength, Grammar and Clarity, Organization and Structure, Evidence and Reasoning. Explain each score with exact quotes. Give Top 3 Improvements. The app calculates the overall. State this is an AI estimate."
      : action;

    const selectedStart=editor.current?.selectionStart??selection.start,selectedEnd=editor.current?.selectionEnd??selection.end;
    const chosen=reviewScope==="selection"?content.slice(selectedStart,selectedEnd):content;
    if(!chosen.trim()){setAiLoading(false);setAiError("Select a passage in the editor before reviewing the selection.");return;}
    const location=reviewScope==="selection"?`Selected characters ${selectedStart+1}–${selectedEnd}`:"Opening excerpt";
    const capacity=reviewCapacity(isFollowUp?action:instructions,brief,location);
    const reviewed=chosen.slice(0,capacity);
    const evidence:ReviewEvidence={id:crypto.randomUUID(),title,text:reviewed,location:`${location}${chosen.length>capacity?` · first ${capacity} characters only`:""}`,createdAt:Date.now(),brief:`Audience: ${brief.audience||"Unspecified"} · Purpose: ${brief.purpose||"Unspecified"} · Preserve: ${brief.boundaries||"No additional boundaries"} · ${brief.commentOnly?"Comments only":"Rewrites permitted"}`};
    const message=writingReviewPrompt(isFollowUp?action:instructions,reviewed,brief,evidence.location);

    const essayTitle = title.trim() || "Untitled Essay";
    const previousHistory: WritingMessage[] = [];
    if (isFollowUp) {
      for (let i = chatHistory.length - 1; i >= 1 && previousHistory.length < 8; i -= 2) {
        const reply = chatHistory[i], question = chatHistory[i-1];
        if (reply.role !== "assistant" || question.role !== "user" || reply.essayTitle !== essayTitle) break;
        previousHistory.unshift(question, reply);
      }
    }

    try {
      const response = await fetch("/api/study/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          subject: "writing",
          history: previousHistory.map(({role, content}) => ({role, content: content.slice(0,4000)})),
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          handleAIRateLimit(response);
        }

        throw new Error(
          response.status === 413
            ? "Request too large (413). Please shorten the essay."
            : `AI request failed (HTTP ${response.status}).`
        );
      }

      const answer = await readStudyStream(response, setStreamingAnswer, true);
      const finalAnswer =
        action === "Evaluate My Essay"
          ? normalizeEssayEvaluation(answer)
          : answer;

      setChatHistory((current) => [
        ...current,
        { role: "user" as const, content: action },
        { role: "assistant" as const, content: finalAnswer, evidence, essayTitle: evidence.title.trim() || "Untitled Essay" },
      ].slice(-20));
      if (isFollowUp) setFollowUp(current => current.trim() === action ? "" : current);
    } catch (error) {
      setAiError(
        error instanceof Error
          ? error.message
          : "Unable to connect to the AI Writing Coach."
      );
    } finally {
      setAiLoading(false);
    }
  },[aiLoading,retrySeconds,content,reviewScope,selection,brief,title,chatHistory,handleAIRateLimit,setAiError,setAiLoading,setStreamingAnswer,setChatHistory,setFollowUp]);

  function downloadEssay() {
    const blob = new Blob([`${title}\n\n${content}`], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${title
      .replace(/[^a-z0-9-_ ]/gi, "")
      .trim()
      .replace(/\s+/g, "-") || "essay"}.txt`;

    link.click();
    URL.revokeObjectURL(url);
  }

  function applyTemplate(template: string) {
    const start=editor.current?.selectionStart??content.length,end=editor.current?.selectionEnd??start;
    setContent(content.slice(0,start)+(start>0?"\n\n":"")+template+(end<content.length?"\n\n":"")+content.slice(end));setSelection({start:0,end:0});setTemplatesOpen(false);requestAnimationFrame(()=>editor.current?.focus());
  }

  return (
    <main className={`studio-writing min-h-screen bg-[#080d19] text-white${focusMode?" writing-focus-mode":""}`}>
      <StudyNavigation />
      <section className="writing-hero mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-5 px-6 pt-7">
        <div><p className="text-xs font-semibold tracking-widest text-cyan-300">THE WRITING ROOM</p><h1 className="mt-3 text-4xl">dAI Writing <em>Studio</em></h1><p className="mt-3 text-sm text-slate-400">Draft your essay, then choose a passage for feedback.</p><StudyGuide section="Writing Studio">Start with a blank page or a template. To check a paragraph, highlight it in the editor and choose Selected passage under Review scope. Pick a focus, such as whether your evidence supports your claim. Download your draft to keep a copy.</StudyGuide></div>
        {feedbackWarning && <p role="status">{feedbackWarning}</p>}

      </section>

      <div className="writing-workspace mx-auto max-w-7xl px-6 pt-3 pb-8">
        <div className="writing-tools">
          <details className="writing-templates rounded-2xl border border-white/10 bg-[#111a2b] p-5" open={templatesOpen} onToggle={e=>setTemplatesOpen(e.currentTarget.open)}>
            <summary className="mb-3 cursor-pointer text-sm font-semibold text-slate-200">Start with a Writing Template</summary>

            <p className="mb-4 text-sm text-slate-300">A template inserts an outline at your cursor. It replaces any selected text.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {prompts.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  disabled={!ready}
                  onClick={() => applyTemplate(prompt.template)}
                  className="rounded-xl border border-white/10 bg-[#0c1424] p-4 text-left transition hover:border-cyan-400/50"
                >
                  <span className="block font-semibold text-cyan-300">
                    {prompt.label}
                  </span>

                  <span className="mt-2 block text-xs leading-5 text-slate-400">
                    {prompt.description}
                  </span>
                </button>
              ))}
            </div>
          </details>

          <WritingWorkbench title={title} content={content} ready={ready} busy={aiLoading} brief={brief} onBrief={setBrief} onLoad={(t,c)=>{setTitle(t);setContent(c);setSelection({start:0,end:0});}} onRecheck={handleRecheck}/>
        </div>
        <div className="writing-columns grid items-start gap-6">
          <section className="writing-editor-panel overflow-hidden rounded-2xl border border-white/10 bg-[#111a2b]">
            <div className="draft-heading">
              <input
                disabled={!ready}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                aria-label="Essay title"
                data-untitled={title.trim()==="Untitled Essay" || undefined}
                placeholder="Essay title"
                title={title}
                className="min-w-0 grow bg-transparent text-ellipsis"
              />
              <button id="writing-focus-toggle" type="button" aria-pressed={focusMode} onClick={()=>{setFocusMode(!focusMode);requestAnimationFrame(returnToEditor);}} className="min-h-11 rounded-lg border border-current px-3 py-2 text-sm">{focusMode?"Exit focus view":"Focus on writing"}</button>
              <div className="draft-totals flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span>{wordCount} {wordCount===1?"word":"words"}</span>
                <span>{characterCount} {characterCount===1?"character":"characters"}</span>
                {selection.end>selection.start&&<span className="draft-selection">{selection.end-selection.start} selected</span>}
                <span>
                  {essayWarning ? <strong role="status">{essayWarning}</strong> : !ready ? "Preparing editor…" : content.trim() ? (savedAt ? `Saved at ${savedAt}` : "Saved in this browser") : "Ready to write"}
                </span>
              </div>
            </div>

            <textarea
              ref={editor}
              onBlur={e=>setSelection({start:e.currentTarget.selectionStart,end:e.currentTarget.selectionEnd})}
              onSelect={e=>setSelection({start:e.currentTarget.selectionStart,end:e.currentTarget.selectionEnd})}
              disabled={!ready}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              aria-label="Essay content"
              placeholder="What should your reader remember? Start with one sentence."
              spellCheck
              className="writing-editor min-h-[320px] w-full resize-y bg-transparent p-6 text-base leading-8"
            />
            {content.trim() && <div className="p-4"><button type="button" disabled={!ready} onClick={downloadEssay} className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950">Download Essay ↓</button></div>}
          </section>

          <aside className="writing-coach rounded-2xl border border-white/10 bg-[#111a2b] p-6"><button type="button" onClick={returnToEditor} className="float-right mb-2 ml-3 min-h-11 rounded-lg border border-white/20 px-3 py-2 text-sm">Return to editor ↑</button>
            <div className="mb-6">
              <span className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-300">
                AI Writing Coach
              </span>

              <h2 className="clear-both">
                Choose a review
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                {reviewScope==="selection"?"Highlight the passage you want to review in the editor.":"This review starts at the beginning of your draft."} To cover every section, choose Analyze Full Essay.
              </p>
            </div>

            <label className="mb-4 block text-sm">Review scope<select aria-label="Review scope" value={reviewScope} onChange={e=>setReviewScope(e.target.value)} className="mt-2 block w-full rounded border border-white/20 bg-slate-950 p-2"><option value="opening">Opening excerpt</option><option value="selection">Selected passage · {selection.end-selection.start} characters</option></select></label>
            {content.length > 2600 && (
              <p className="mb-4 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200">
                A long excerpt may be cut short. Each review includes the exact text you sent.
              </p>
            )}

            <div className="my-4 space-y-3"><label className="block text-sm">Review focus<select aria-label="Review focus" className="mt-2 block w-full rounded border border-white/20 bg-slate-950 p-3" value={specialistReview} onChange={e=>setSpecialistReview(e.target.value)}><optgroup label="General review">{["Evaluate My Essay","Review my thesis statement","Improve clarity and grammar","Evaluate my argument","Suggest stronger transitions","Identify areas needing evidence"].map(key=><option key={key}>{key}</option>)}</optgroup><optgroup label="Editorial review">{Object.keys(writingReviews).map(key=><option key={key}>{key}</option>)}</optgroup></select></label><button type="button" disabled={aiLoading||retrySeconds>0||!content.trim()} className="review-action rounded-lg border border-cyan-300/30 bg-cyan-300 px-3 py-3 text-sm font-semibold disabled:opacity-50" onClick={()=>void requestFeedback(specialistReview)}>Review: {specialistReview}</button></div>
                <button
                  type="button"
                  onClick={() => void analyzeFullEssay()}
                  disabled={aiLoading || retrySeconds > 0 || !content.trim()}
                  className="review-action mb-4 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/20 disabled:opacity-50"
                >
                  Analyze Full Essay
                </button>
<div className="writing-conversation-panel mt-8 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
              <h3 className="text-sm font-semibold text-cyan-300">
                AI Writing Conversation
              </h3>

              {aiError && (
                <p role="alert" className="mt-3 text-sm text-red-300">
                  {aiError}
                </p>
              )}
              {!chatHistory.length&&aiError&&<button type="button" disabled={aiLoading} onClick={resetConversation} className="mt-3 min-h-11 text-sm text-cyan-200">New Conversation</button>}

              {retrySeconds > 0 && (
                <p className="mt-2 text-sm text-amber-300">
                  AI available again in {Math.floor(retrySeconds / 60)}m{" "}
                  {retrySeconds % 60}s
                </p>
              )}


              {latestValidEvaluation && (
                <div className="mt-4">
                  <p className="text-sm text-slate-300">Evaluated draft · {evaluatedTitle}</p>
                  <EssayScoreDashboard
                    feedback={latestValidEvaluation.content}
                  />
                </div>
              )}

              <div className="writing-conversation mt-4 space-y-4">
                {latestValidEvaluation&&<div className="writing-report-controls mb-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={downloadPDFReport}
                    disabled={
                      !latestValidEvaluation
                    }
                    className="mr-3 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20 disabled:opacity-40"
                  >
                    Print or save PDF report
                  </button>
<button
                  type="button"
                  onClick={downloadEvaluationReport}
                  disabled={
                    !latestValidEvaluation
                  }
                  className="rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-400/20 disabled:opacity-40"
                >
                  Download Evaluation Report
                </button></div>}
{chatHistory.map((message, index) => (
                  <div
                    key={index}
                    className={"writing-message " + (
                      message.role === "user"
                        ? "ml-6 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3"
                        : "rounded-xl border border-white/10 bg-[#0c1424] p-4")
                    }
                  >
                    <p className="mb-2 text-xs font-semibold text-cyan-300">
                      {message.role === "user" ? "You" : "AI Writing Coach"}
                      {message.role === "assistant" && message.essayTitle && message.essayTitle !== (title.trim() || "Untitled Essay") && ` · ${message.essayTitle}`}
                    </p>

                    {message.role==="assistant"&&message.evidence&&<WritingReviewEvidence evidence={message.evidence} feedback={message.content} current={content} onLocate={locateQuote} onRecheck={handleRecheck}/>}
                    {!message.evidence&&<div className="min-w-0 break-words text-sm leading-7 text-slate-200 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:text-cyan-200">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm, remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>}
                  </div>
                ))}

                {aiLoading && (
                  <div className="rounded-xl border border-white/10 bg-[#0c1424] p-4">
                    <p className="mb-2 text-xs font-semibold text-cyan-300">
                      AI Writing Coach · Responding...
                    </p>

                    {streamingAnswer ? (
                      <div className="min-w-0 break-words text-sm leading-7 text-slate-200 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {streamingAnswer}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-400">
                        Reviewing your writing...
                      </p>
                    )}
                  </div>
                )}

                {!chatHistory.length && !aiLoading && !aiError && (
                  <p className="text-sm text-slate-400">
                    Your feedback will appear here. You can then ask a follow-up question.
                  </p>
                )}
              </div>
            </div>

            {chatHistory.length>0&&<div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-200">
                  Ask a Follow-up Question
                </h3>

                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={resetConversation}
                  className="text-xs text-cyan-300 hover:text-cyan-200 disabled:opacity-50"
                >
                  New Conversation
                </button>
              </div>

              <form
                className="mt-3 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  const question = followUp.trim();

                  if (!question || aiLoading) return;

                  void requestFeedback(question, true);
                }}
              >
                <textarea
                  value={followUp}
                  onChange={(event) => setFollowUp(event.target.value)}
                  placeholder="Ask about your thesis, evidence, structure..."
                  aria-label="Follow-up question"
                  rows={3}
                  maxLength={500}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#0c1424] p-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
                />

                <button
                  type="submit"
                  disabled={aiLoading || retrySeconds > 0 || !followUp.trim()}
                  className="rounded-lg bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {aiLoading ? "Thinking..." : "Send Question"}
                </button>
              </form>

              {chatHistory.length > 0 && (
                <p className="mt-3 text-xs text-slate-500">
                  {Math.ceil(chatHistory.length / 2)} conversation {chatHistory.length<=2?"turn":"turns"}
                </p>
              )}
            </div>}

            <p className="mt-6 text-xs leading-5 text-slate-500">
              Your draft stays in this browser. Download a copy to keep a backup.
            </p>
          </aside>
        </div>
      </div>
    
      <div className="mx-auto max-w-5xl px-6 py-6 text-center text-sm text-slate-400">
        Need help with dAI Learning Studio?{" "}
        <a
          href="mailto:support@eai.engineering"
          className="font-medium text-cyan-400 hover:underline"
        >
          Contact Technical Support
        </a>
      </div>

</main>
  );
}
