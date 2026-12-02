"use client";
import { useEffect, useState } from "react";

// Types and deletes each role in turn. Server HTML shows the first role, and the
// full list is always available to screen readers.
export default function TypingRoles({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "hold") t = setTimeout(() => setPhase("delete"), 2200);
    else if (phase === "delete") {
      if (text.length) t = setTimeout(() => setText(text.slice(0, -1)), 35);
      else { setI((i + 1) % roles.length); setPhase("type"); }
    } else {
      if (text.length < full.length) t = setTimeout(() => setText(full.slice(0, text.length + 1)), 70);
      else setPhase("hold");
    }
    return () => clearTimeout(t);
  }, [text, phase, i, roles]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="text-accent">
        {text}
        <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-accent" />
      </span>
    </>
  );
}
