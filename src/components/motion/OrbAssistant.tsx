"use client";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LINKS } from "@/data/content";

// Floating "ask me" orb with pre-written answers (keyword matched, no AI backend).
const ANSWERS: { keys: string[]; label: string; text: string }[] = [
  { keys: ["who", "about", "arunendra", "yourself"], label: "Who are you?", text: "I'm Arunendra, a final-year B.Tech CSE (AI & Data Science) student at IIIT Manipur. I work on machine learning, LLM applications, and the backend and full-stack software around them." },
  { keys: ["skill", "stack", "tech", "language"], label: "What's your stack?", text: "Python, C++, JavaScript/TypeScript and Go. For ML: TensorFlow, PyTorch, LLMs and RAG with LangChain. For apps: React, Next.js, Node/Express and REST APIs, with PostgreSQL and MongoDB." },
  { keys: ["intern", "experience", "research", "work"], label: "Where have you interned?", text: "Research at IIIT Vadodara (CNN-based reversible data hiding and image security) and NIT Warangal (optimisation for fog/cloud scheduling). Software internships at Dciphers IT Solutions (a Go-based network monitoring system) and Vandana Travel Experts." },
  { keys: ["project", "built", "build"], label: "Best projects?", text: "CodeOrbit (coding-profile dashboard with LLM recommendations), ScholarSynth (Gemini-powered paper analysis), clairoute (a cost-aware LLM router on PyPI) and a Network Management System in Go. They're all in the Projects section." },
  { keys: ["kaggle", "achieve", "award", "medal", "leetcode"], label: "Achievements?", text: "A Kaggle competition bronze in Biohub Cell Tracking (287th of 3,947), Flipkart GRiD 7.0 national semifinalist, LeetCode 100 Days badge, and merged PRs in redis-py, Podman, Medusa and Documenso." },
  { keys: ["contact", "email", "hire", "reach", "job", "role"], label: "How do I contact you?", text: `Email ${LINKS.email}, or use the contact form at the bottom of the page. I'm open to SDE and ML roles.` },
];
const FALLBACK = "I only have a few pre-written answers. Try one of the suggestions, or use the contact form and I'll reply personally.";

type Msg = { from: "me" | "you"; text: string };

export default function OrbAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "me", text: "Hi! Ask me anything about my work, or pick a question below." }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs, typing]);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    setMsgs((m) => [...m, { from: "you", text: q }]);
    setInput("");
    setTyping(true);
    const lower = q.toLowerCase();
    const hit = ANSWERS.find((a) => a.keys.some((k) => lower.includes(k)));
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { from: "me", text: hit?.text ?? FALLBACK }]); }, 700);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask about Arunendra"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="absolute bottom-16 right-0 flex h-[28rem] w-[min(22rem,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/20"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-sm font-medium text-fg">Ask about me</p>
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted hover:text-fg"><X className="h-4 w-4" /></button>
            </div>
            <div ref={list} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
              {msgs.map((m, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-3 py-2 leading-relaxed ${m.from === "me" ? "bg-elevated text-fg" : "ml-auto bg-accent text-accent-fg"}`}
                >
                  {m.text}
                </motion.p>
              ))}
              {typing && (
                <div className="flex w-14 gap-1 rounded-2xl bg-elevated px-3 py-3" aria-label="Typing">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-muted" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.12 }} />
                  ))}
                </div>
              )}
            </div>
            <div className="flex gap-1.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {ANSWERS.map((a) => (
                <button key={a.label} onClick={() => ask(a.label)} className="shrink-0 rounded-full border border-line px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-fg">
                  {a.label}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2 border-t border-line p-3">
              <label htmlFor="orb-input" className="sr-only">Your question</label>
              <input id="orb-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a question…" className="min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 py-2 text-sm text-fg placeholder:text-subtle focus:border-accent focus:outline-none" />
              <button type="submit" aria-label="Send" className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-fg"><Send className="h-4 w-4" /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close questions panel" : "Ask about Arunendra"}
        aria-expanded={open}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="pulse-dot relative grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-fg shadow-lg shadow-accent/30"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
            {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
