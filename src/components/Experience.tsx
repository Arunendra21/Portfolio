import { COMMUNITY, INDUSTRY, RESEARCH, type ExperienceItem } from "@/data/content";
import Section from "./Section";

function Entry({ item }: { item: ExperienceItem }) {
  return (
    <li className="reveal card p-6 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="text-lg font-semibold tracking-tight text-fg">{item.org}</h4>
        <p className="font-mono text-xs text-subtle">{item.period}</p>
      </div>
      <p className="mt-1 text-sm text-fg/90">{item.role}</p>
      <p className="text-xs text-subtle">{item.location}</p>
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
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
    </li>
  );
}

function Group({ title, items }: { title: string; items: ExperienceItem[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[12rem_1fr]">
      <h3 className="reveal text-sm font-medium text-fg lg:pt-6">{title}</h3>
      <ol className="space-y-4">
        {items.map((i) => (
          <Entry key={i.org} item={i} />
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Research and industry internships"
      intro="Two research internships and two software engineering internships, listed separately below."
    >
      <div className="space-y-14">
        <Group title="Research" items={RESEARCH} />
        <Group title="Industry" items={INDUSTRY} />
        <div className="grid gap-6 lg:grid-cols-[12rem_1fr]">
          <h3 className="reveal text-sm font-medium text-fg">Leadership &amp; community</h3>
          <ul className="reveal divide-y divide-line border-y border-line">
            {COMMUNITY.map((c) => (
              <li key={c.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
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
