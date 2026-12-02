import { GraduationCap } from "lucide-react";
import { FOCUS_AREAS, PROFILE, SKILLS } from "@/data/content";
import SkillSphere from "./motion/SkillSphere";
import Section from "./Section";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export default function About() {
  const allSkills = SKILLS.flatMap((g) => g.items);
  return (
    <Section id="about" eyebrow="About" title="Engineer-in-training with a research habit">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-5 text-base leading-relaxed text-muted">
          <p className="reveal" style={i(0)}>
            I like problems where machine learning meets real software. That has meant training CNN predictors for
            reversible data hiding, tuning optimisation algorithms for cloud scheduling, and building the Go services
            and React dashboards that turn models and data into something people can use.
          </p>
          <p className="reveal" style={i(1)}>
            Lately most of my time goes into LLM applications: routing prompts between models, voice agents with
            memory, and tools that read research papers. Outside that I reproduce papers, contribute to open source
            (redis-py, Podman, Medusa, Documenso) and practise DSA on LeetCode.
          </p>

          <div className="reveal card shine mt-8 flex gap-4 p-5 transition-transform duration-300 hover:-translate-y-1" data-anim="scale" style={i(2)}>
            <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-medium text-fg">{PROFILE.education.degree}</p>
              <p className="mt-1 text-sm">{PROFILE.education.institution} · currently in the {PROFILE.education.status}</p>
            </div>
          </div>

          <div className="pt-4">
            <h3 className="reveal text-sm font-medium text-fg">What I focus on</h3>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {FOCUS_AREAS.map((f, n) => (
                <li key={f} className="reveal group flex gap-2" data-anim="left" style={i(n)}>
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent transition-transform group-hover:scale-[2.5]" aria-hidden="true" />
                  <span className="transition-colors group-hover:text-fg">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="reveal" data-anim="scale">
            <SkillSphere words={allSkills} />
            <p className="mt-1 text-center text-xs text-subtle">Drag to spin</p>
          </div>
          <dl className="space-y-4">
            {SKILLS.map((g, gi) => (
              <div key={g.group} className="reveal" style={i(gi)}>
                <dt className="text-xs text-subtle">{g.group}</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <span key={s} className="chip transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-fg">{s}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
