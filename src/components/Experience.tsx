import { COMMUNITY, INDUSTRY, RESEARCH, type ExperienceItem } from "@/data/content";
import TiltCard from "./motion/TiltCard";
import TimelineLine from "./motion/TimelineLine";
import Section from "./Section";

function Entry({ item, n }: { item: ExperienceItem; n: number }) {
  return (
    <li className="reveal relative" data-anim="right" style={{ "--i": n } as React.CSSProperties}>
      <span aria-hidden="true" className="absolute -left-6 top-8 h-[9px] w-[9px] rounded-full border-2 border-accent bg-bg sm:-left-8 sm:h-[11px] sm:w-[11px]" />
      <TiltCard max={3} className="card p-6 sm:p-7">
        <div className="relative">
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 font-mono text-sm font-semibold text-accent">
              {item.mono}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h4 className="text-lg font-semibold tracking-tight text-fg">{item.org}</h4>
                <p className="font-mono text-xs text-subtle">{item.period}</p>
              </div>
              <p className="mt-0.5 text-sm text-fg/90">{item.role}</p>
              <p className="text-xs text-subtle">{item.location}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            {item.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {item.tech.map((t) => (
              <li key={t} className="chip transition-colors hover:border-accent hover:text-fg">{t}</li>
            ))}
          </ul>
        </div>
      </TiltCard>
    </li>
  );
}

function Group({ title, items }: { title: string; items: ExperienceItem[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[12rem_1fr]">
      <h3 className="reveal text-sm font-medium text-fg lg:pt-6" data-anim="left">{title}</h3>
      <TimelineLine>
        <ol className="space-y-5">
          {items.map((it, n) => <Entry key={it.org} item={it} n={n} />)}
        </ol>
      </TimelineLine>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve worked and researched">
      <div className="space-y-14">
        <Group title="Research" items={RESEARCH} />
        <Group title="Industry" items={INDUSTRY} />
        <div className="grid gap-6 lg:grid-cols-[12rem_1fr]">
          <h3 className="reveal text-sm font-medium text-fg" data-anim="left">Leadership &amp; community</h3>
          <ul className="divide-y divide-line border-y border-line">
            {COMMUNITY.map((c, n) => (
              <li key={c.title} className="reveal group flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6" style={{ "--i": n } as React.CSSProperties}>
                <div className="transition-transform duration-300 group-hover:translate-x-1">
                  <p className="text-sm font-medium text-fg">{c.title}</p>
                  <p className="text-sm text-muted">{c.detail}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-subtle">{c.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
