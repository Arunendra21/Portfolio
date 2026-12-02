import Image from "next/image";
import { ArrowUpRight, Award, BadgeCheck, GitMerge, Medal } from "lucide-react";
import {
  CERTIFICATIONS,
  HIGHLIGHTS,
  LEETCODE_BADGES,
  LINKS,
  OPEN_SOURCE_PRS,
  type Badge,
} from "@/data/content";
import type { ContributionDay, LeetCodeStats } from "@/lib/live";
import ContributionGraph from "./ContributionGraph";
import { GitHubIcon, LeetCodeIcon } from "./Icons";
import Section from "./Section";

function MaybeLink({ href, children, className }: { href?: string; children: React.ReactNode; className?: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );
}

function BadgeCard({ b, Fallback }: { b: Badge; Fallback: typeof Award }) {
  return (
    <li className="reveal">
      <MaybeLink
        href={b.href}
        className="card flex h-full items-center gap-4 p-4 transition-colors hover:border-fg/20"
      >
        <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-elevated">
          {b.image ? (
            <Image src={b.image} alt={`${b.title} badge`} fill sizes="64px" className="object-contain p-1" />
          ) : (
            <Fallback className="h-7 w-7 text-accent" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium leading-snug text-fg">{b.title}</p>
          <p className="mt-0.5 text-xs text-muted">{b.issuer}</p>
          {b.date && <p className="mt-0.5 font-mono text-[11px] text-subtle">{b.date}</p>}
        </div>
      </MaybeLink>
    </li>
  );
}

export default function Achievements({
  leetcode,
  github,
}: {
  leetcode: LeetCodeStats;
  github: { total: number; days: ContributionDay[] } | null;
}) {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Competitions, contributions and certifications"
    >
      {/* Headline achievements */}
      <ul className="grid gap-4 md:grid-cols-2">
        {HIGHLIGHTS.map((h, i) => (
          <li key={h.title} className="reveal">
            <MaybeLink href={h.href} className="card flex h-full gap-5 p-6 transition-colors hover:border-fg/20">
              <div
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${
                  i === 0 ? "bg-[#c07a3c]/15 text-[#b06c2f] dark:text-[#e0a06a]" : "bg-accent/10 text-accent"
                }`}
              >
                {i === 0 ? <Medal className="h-7 w-7" aria-hidden="true" /> : <Award className="h-7 w-7" aria-hidden="true" />}
              </div>
              <div>
                <p className="text-lg font-semibold tracking-tight text-fg">{h.title}</p>
                <p className="mt-1 text-sm text-muted">{h.issuer}</p>
                {h.note && <p className="mt-2 text-sm text-muted">{h.note}</p>}
                {h.date && <p className="mt-2 font-mono text-xs text-subtle">{h.date}</p>}
              </div>
            </MaybeLink>
          </li>
        ))}
      </ul>

      {/* Coding activity */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="reveal card min-w-0 p-6">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-medium text-fg">
              <LeetCodeIcon className="h-4 w-4" /> LeetCode
            </p>
            <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted hover:text-fg">
              Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-5 text-4xl font-semibold tracking-tight text-fg">{leetcode.total}</p>
          <p className="text-sm text-muted">problems solved · {leetcode.activeDays} active days</p>
          <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              ["Easy", leetcode.easy],
              ["Medium", leetcode.medium],
              ["Hard", leetcode.hard],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-elevated py-2.5">
                <dt className="text-[11px] text-subtle">{k}</dt>
                <dd className="text-base font-semibold text-fg">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-5 grid grid-cols-3 gap-2" aria-label="LeetCode badges">
            {LEETCODE_BADGES.map((b) => (
              <li key={b.title} className="flex flex-col items-center text-center">
                <Image src={b.image!} alt={`LeetCode ${b.title}`} width={72} height={72} className="h-16 w-16 sm:h-[72px] sm:w-[72px]" />
                <span className="mt-1 text-[11px] leading-tight text-muted">{b.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal card flex min-w-0 flex-col p-6">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-medium text-fg">
              <GitHubIcon className="h-4 w-4" /> GitHub activity
            </p>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted hover:text-fg">
              Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-5">
            {github ? (
              <ContributionGraph days={github.days} total={github.total} />
            ) : (
              <p className="text-sm text-muted">
                Contribution data is unavailable right now. See the{" "}
                <a className="link" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub profile</a>.
              </p>
            )}
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-fg">
            <GitMerge className="h-4 w-4 text-accent" aria-hidden="true" /> Merged open-source pull requests
          </p>
          <ul className="mt-3 divide-y divide-line text-sm">
            {OPEN_SOURCE_PRS.map((pr) => (
              <li key={pr.href}>
                <a href={pr.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="shrink-0 font-mono text-xs text-subtle sm:w-56 sm:truncate">{pr.repo}</span>
                  <span className="text-muted group-hover:text-fg">{pr.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-subtle">Also a Hacktoberfest 2024 and GSSoC 2025 contributor.</p>
        </div>
      </div>

      {/* Certifications */}
      <h3 className="reveal mt-12 text-sm font-medium text-fg">Certifications</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATIONS.map((c) => (
          <BadgeCard key={c.title} b={c} Fallback={BadgeCheck} />
        ))}
      </ul>
    </Section>
  );
}
