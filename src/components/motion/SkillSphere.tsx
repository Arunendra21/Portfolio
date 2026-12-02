"use client";
import { useEffect, useMemo, useRef } from "react";

// Rotating 3D word sphere (CSS 3D + one rAF loop). Drag or move the mouse to steer it.
// Pauses when off-screen; static for reduced motion.
export default function SkillSphere({ words }: { words: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const points = useMemo(() => {
    const n = words.length, golden = Math.PI * (3 - Math.sqrt(5));
    return words.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = golden * i;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });
  }, [words]);

  useEffect(() => {
    const el = box.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = 0.0012, ay = 0.0025, angX = 0, angY = 0, raf = 0, running = false;
    let dragging = false, lx = 0, ly = 0;

    const render = () => {
      const R = el.clientWidth * 0.42;
      const cx = Math.cos(angX), sx = Math.sin(angX), cy = Math.cos(angY), sy = Math.sin(angY);
      points.forEach((p, i) => {
        const x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx, z2 = p.y * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        const scale = 0.62 + depth * 0.55;
        const node = items.current[i];
        if (node) {
          node.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${scale})`;
          node.style.opacity = String(0.1 + depth * depth * 0.9);
          node.style.zIndex = String(Math.round(z2 * 100) + 100);
        }
      });
    };
    const loop = () => {
      if (!dragging) { angX += ax; angY += ay; ax += (0.0012 - ax) * 0.02; ay += (0.0025 - ay) * 0.02; }
      render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!running && !reduced) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    render();

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(el);
    const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      ay = dx * 0.004; ax = -dy * 0.004; angY += ay; angX += ax;
      if (reduced) render();
    };
    const up = () => (dragging = false);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => { stop(); io.disconnect(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, [points]);

  return (
    <div
      ref={box}
      role="img"
      aria-label={`Skills: ${words.join(", ")}`}
      data-cursor
      className="relative mx-auto aspect-square w-full max-w-[22rem] cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      <div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-accent/10 blur-3xl" />
      {words.map((w, i) => (
        <span
          key={w}
          ref={(n) => { items.current[i] = n; }}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-md px-1.5 font-mono text-xs font-medium text-fg transition-colors hover:text-accent sm:text-[13px]"
        >
          {w}
        </span>
      ))}
    </div>
  );
}
