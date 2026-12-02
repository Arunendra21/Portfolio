import type { ReactNode } from "react";

export default function Section({
  id, eyebrow, title, intro, children, className = "",
}: { id: string; eyebrow: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative border-t border-line py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        <header className="reveal max-w-2xl" data-anim="blur">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          <span className="heading-line" aria-hidden="true" />
          {intro && <p className="mt-5 text-base leading-relaxed text-muted">{intro}</p>}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
