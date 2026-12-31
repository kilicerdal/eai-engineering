import type { ReactNode } from "react";
import "./studio.css";

// Shared site rules use .eai-study-studio. The learning stylesheet uses .dai
// to keep its repeated scope short while preserving selector specificity.
export default function StudySurface({ children }: { children: ReactNode }) {
  return <div className="eai-study-studio dai">{children}</div>;
}
