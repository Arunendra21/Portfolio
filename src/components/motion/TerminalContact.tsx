"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Send } from "lucide-react";
import { useState } from "react";
import { LINKS } from "@/data/content";

// Contact form styled as a terminal session. Sends through Formspree (same
// endpoint as the original site) and logs each step.
const ENDPOINT = "https://formspree.io/f/xwvzbpyj";

export default function TerminalContact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [log, setLog] = useState<string[]>(["$ contact --to arunendra", "ready. fill in the fields below and press send."]);
  const [copied, setCopied] = useState(false);
  const push = (l: string) => setLog((x) => [...x.slice(-6), l]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { push("error: all three fields are required."); return; }
    setStatus("sending");
    push(`> sending message from ${form.name}…`);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error(String(res.status));
      push("✓ delivered. thanks, I'll get back to you by email.");
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch {
      push(`✗ couldn't send right now. please email ${LINKS.email} instead.`);
      setStatus("error");
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); push("> email address copied to clipboard"); setTimeout(() => setCopied(false), 1800); } catch {}
  };

  const field = "w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none";

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-black/10">
      <div className="flex items-center gap-2 border-b border-line bg-elevated px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <p className="ml-2 font-mono text-xs text-subtle">~/contact</p>
        <button type="button" onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-muted transition-colors hover:bg-bg hover:text-fg">
          {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "copied" : "copy email"}
        </button>
      </div>
      <div className="min-h-[5.5rem] space-y-1 px-4 pt-4 font-mono text-xs" aria-live="polite">
        <AnimatePresence initial={false}>
          {log.map((l, i) => (
            <motion.p key={l + i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={l.startsWith("✓") ? "text-accent" : l.startsWith("✗") || l.startsWith("error") ? "text-red-500" : "text-muted"}>
              {l}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
      <form onSubmit={submit} className="grid gap-3 p-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1 block font-mono text-[11px] text-subtle">name</label>
          <input id="c-name" name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1 block font-mono text-[11px] text-subtle">email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="you@company.com" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-msg" className="mb-1 block font-mono text-[11px] text-subtle">message</label>
          <textarea id="c-msg" name="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-none`} placeholder="What would you like to talk about?" />
        </div>
        <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} type="submit" disabled={status === "sending"} className="btn-primary sm:col-span-2 disabled:opacity-60">
          <Send className="h-4 w-4" aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}
        </motion.button>
      </form>
    </div>
  );
}
