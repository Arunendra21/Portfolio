import { GraduationCap } from "lucide-react";
import { FOCUS_AREAS, PROFILE, SKILLS } from "@/data/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineer-in-training with a research habit">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="reveal space-y-5 text-base leading-relaxed text-muted">
          <p>
            I like problems where machine learning meets real software. That has meant training CNN predictors for
            reversible data hiding, tuning optimisation algorithms for cloud scheduling, and building the Go services
            and React dashboards that turn models and data into something people can use.
          </p>
          <p>
            Lately most of my time goes into LLM applications: routing prompts between models, voice agents with
            memory, and tools that read research papers. Outside that I reproduce papers, contribute to open source
            (redis-py, Podman, Medusa, Documenso) and practise DSA on LeetCode.
          </p>

          <div className="card mt-8 flex gap-4 p-5">
            <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-medium text-fg">{PROFILE.education.degree}</p>
              <p className="mt-1 text-sm">
                {PROFILE.education.institution} · currently in the {PROFILE.education.status}
              </p>
            </div>
          </div>
        </div>

        <div className="reveal space-y-8">
          <div>
            <h3 className="text-sm font-medium text-fg">What I focus on</h3>
            <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2 lg:grid-cols-1">
              {FOCUS_AREAS.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-fg">Core skills</h3>
            <dl className="mt-3 space-y-4">
              {SKILLS.map((g) => (
                <div key={g.group}>
                  <dt className="text-xs text-subtle">{g.group}</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}
