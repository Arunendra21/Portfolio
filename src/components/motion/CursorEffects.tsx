"use client";
import { useEffect, useRef } from "react";

// Cursor dot + trailing ring + soft background glow. Desktop (fine pointer) only,
// disabled for reduced motion. Runs on one rAF loop and writes transforms directly.
export default function CursorEffects() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, gx = mx, gy = my;
    let hover = false, down = false, visible = false, raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!visible) { visible = true; rx = gx = mx; ry = gy = my; [dot, ring, glow].forEach((r) => r.current && (r.current.style.opacity = "1")); }
      const t = e.target as Element | null;
      hover = !!t?.closest("a, button, summary, input, textarea, [data-cursor]");
    };
    const onLeave = () => { visible = false; [dot, ring].forEach((r) => r.current && (r.current.style.opacity = "0")); };
    const onDown = () => (down = true);
    const onUp = () => (down = false);

    const tick = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      gx += (mx - gx) * 0.06; gy += (my - gy) * 0.06;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${hover ? 0 : 1})`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${(hover ? 1.7 : 1) * (down ? 0.8 : 1)})`;
      if (glow.current) glow.current.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden [@media(pointer:fine)]:block">
      <div ref={glow} className="absolute left-0 top-0 -z-10 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-700" style={{ background: "radial-gradient(circle, rgb(var(--accent) / 0.07), transparent 60%)" }} />
      <div ref={ring} className="absolute left-0 top-0 h-8 w-8 rounded-full border border-accent/60 opacity-0 transition-[opacity,width,height] duration-200" />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-200" />
    </div>
  );
}
