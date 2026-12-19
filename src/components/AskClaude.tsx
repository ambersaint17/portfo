"use client";
import { useEffect, useRef, useState } from "react";
import { ASK_PROMPT, askClaudeUrl } from "@/lib/site";
import Icon from "./Icon";

/* The one dealt moment: the prompt types itself into a chat composer, once, when it scrolls into view. */
export default function AskClaude() {
  const [n, setN] = useState(0); const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null); const started = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(ASK_PROMPT.length); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return; started.current = true;
      let i = 0; const id = setInterval(() => { i += 3; setN(Math.min(i, ASK_PROMPT.length)); if (i >= ASK_PROMPT.length) clearInterval(id); }, 22);
    }, { threshold: 0.5 });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  const copy = async () => { try { await navigator.clipboard.writeText(ASK_PROMPT); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  return (
    <div className="composer" ref={box}>
      <div className="txt" aria-label="Prompt sent to Claude">
        <span aria-hidden="true">{ASK_PROMPT.slice(0, n)}{n < ASK_PROMPT.length && <span className="caret" />}</span>
        <span className="sr">{ASK_PROMPT}</span>
      </div>
      <div className="bar">
        <span className="l"><Icon name="sparkles" size={18} /> Opens in Claude, ready to send</span>
        <span style={{ display: "flex", gap: 8 }}>
          <button className="copy" onClick={copy}>{copied ? "Copied" : "Copy prompt"}</button>
          <a className="send" href={askClaudeUrl} target="_blank" rel="noopener">Ask Claude <Icon name="arrow" size={18} /></a>
        </span>
      </div>
    </div>
  );
}
