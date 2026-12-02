"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

// A vertical line that draws itself as you scroll through the list.
export default function TimelineLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <div ref={ref} className="relative pl-6 sm:pl-8">
      <div aria-hidden="true" className="absolute bottom-2 left-[3px] top-2 w-px bg-line sm:left-[5px]" />
      <motion.div aria-hidden="true" style={{ scaleY }} className="absolute bottom-2 left-[3px] top-2 w-px origin-top bg-accent sm:left-[5px]" />
      {children}
    </div>
  );
}
