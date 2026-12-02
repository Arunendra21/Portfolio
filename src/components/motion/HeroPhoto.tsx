"use client";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

// Portrait with a rotating conic ring, cursor tilt and gentle scroll parallax.
export default function HeroPhoto() {
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 150, damping: 18 });
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <motion.div style={{ y: parallax }} className="hero-in relative mx-auto shrink-0 lg:mx-0" data-cursor>
      <motion.div
        className="float relative h-72 w-56 sm:h-[22rem] sm:w-72"
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { px.set(0.5); py.set(0.5); }}
      >
        <div aria-hidden="true" className="absolute -inset-[2px] overflow-hidden rounded-[1.4rem]">
          <div className="ring-spin absolute -inset-[60%]" style={{ background: "conic-gradient(from 0deg, transparent 0 55%, rgb(var(--accent)) 75%, transparent 90%)" }} />
        </div>
        <div className="shine relative h-full w-full overflow-hidden rounded-[1.3rem] border border-line bg-elevated">
          <Image src="/arunendra_photo.webp" alt="Portrait of Arunendra Tripathi" fill priority sizes="(min-width: 640px) 288px, 224px" className="object-cover object-[50%_35%] transition-transform duration-700 hover:scale-105" />
        </div>
        <div aria-hidden="true" className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
      </motion.div>
    </motion.div>
  );
}
