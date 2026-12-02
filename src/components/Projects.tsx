import Image from "next/image";
import { ArrowUpRight, Network } from "lucide-react";
import { FEATURED_PROJECTS, LINKS, MORE_PROJECTS, type Project } from "@/data/content";
import { GitHubIcon } from "./Icons";
import Section from "./Section";

function ProjectLinks({ p }: { p: Project }) {
  if (!p.github && !p.demo) return null;
  return (
    <div className="flex flex-wrap gap-4 text-sm">
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
          <GitHubIcon className="h-4 w-4" /> Code<span className="sr-only"> for {p.title} on GitHub</span>
        </a>
      )}
      {p.demo && (
        <a href={p.demo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
          {p.demo.label}<span className="sr-only"> for {p.title}</span> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function Cover({ p }: { p: Project }) {
  if (p.image) {
    const contain = p.image.includes("codeorbit");
    return (
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-elevated">
        <Image
          src={p.image}
          alt={`${p.title} preview`}
          fill
          sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
          className={contain ? "object-contain p-10" : "object-cover transition-transform duration-500 group-hover:scale-[1.02]"}
        />
      </div>
    );
  }
  // No real screenshot: a quiet icon cover instead of a fake image.
  return (
    <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 border-b border-line bg-elevated">
      <Network className="h-12 w-12 text-accent" strokeWidth={1.5} aria-hidden="true" />
      <p className="font-mono text-xs text-subtle">{p.tech.slice(0, 4).join(" / ")}</p>
    </div>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      intro="A mix of AI applications, backend systems and developer tools. Each one links to its code, and to a demo where one exists."
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {FEATURED_PROJECTS.map((p) => (
          <li key={p.title} className="reveal group card flex flex-col overflow-hidden transition-colors hover:border-fg/20">
            <Cover p={p} />
            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-xs text-accent">{p.tagline}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-muted">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <ProjectLinks p={p} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="reveal mt-16 text-sm font-medium text-fg">More work</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {MORE_PROJECTS.map((p) => (
          <li key={p.title} className="reveal grid gap-3 py-5 md:grid-cols-[1fr_auto] md:items-start md:gap-8">
            <div>
              <p className="font-medium text-fg">
                {p.title} <span className="ml-2 font-mono text-xs font-normal text-subtle">{p.tagline}</span>
              </p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{p.description}</p>
            </div>
            <ProjectLinks p={p} />
          </li>
        ))}
      </ul>

      <p className="reveal mt-8 text-sm text-muted">
        Everything else is on{" "}
        <a className="link" href={LINKS.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>
    </Section>
  );
}
