"use client";

import { useState } from "react";

export default function ContactEmail({email}:{email:string}) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setMessage("Email address copied.");
    } catch {
      setCopied(false);
      setMessage("Copy is unavailable here. Select the email address to copy it, or open it in your email app.");
    }
  }
  return <>
    <div className="contact-desk-email"><a href={`mailto:${email}`}>{email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? "Copied" : "Copy email"}<span aria-hidden="true">{copied ? " ✓" : " +"}</span></button></div>
    <p className="contact-desk-status" data-notice={message ? (copied ? "done" : "interrupted") : undefined} role="status" aria-live="polite">{message}</p>
  </>;
}
