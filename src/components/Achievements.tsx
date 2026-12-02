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
import CountUp from "./motion/CountUp";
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

function BadgeCard({ b, Fallback, n }: { b: Badge; Fallback: typeof Award; n: number }) {
  return (
    <li className="reveal" data-anim="scale" style={{ "--i": n } as React.CSSProperties}>
      <MaybeLink
        href={b.href}
        className="group card shine flex h-full items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
      >
        <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-elevated transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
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
          <li key={h.title} className="reveal" data-anim={i ? "right" : "left"}>
            <MaybeLink href={h.href} className="group card shine relative flex h-full flex-col overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
              <div aria-hidden="true" className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${i === 0 ? "bg-[#c07a3c]/25 opacity-60" : "bg-accent/20 opacity-60"}`} />
              <div className="relative flex items-start justify-between gap-4">
                <p className={`text-4xl font-semibold tracking-tight sm:text-5xl ${i === 0 ? "text-[#b06c2f] dark:text-[#e0a06a]" : "text-accent"}`}>{h.stat}</p>
                <div className={`float grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 ${i === 0 ? "bg-[#c07a3c]/15 text-[#b06c2f] dark:text-[#e0a06a]" : "bg-accent/10 text-accent"}`}>
                  {i === 0 ? <Medal className="h-6 w-6" aria-hidden="true" /> : <Award className="h-6 w-6" aria-hidden="true" />}
                </div>
              </div>
              <p className="relative mt-6 text-lg font-semibold tracking-tight text-fg">{h.title}</p>
              <p className="relative mt-1 text-sm text-muted">{h.issuer}</p>
              {h.note && <p className="relative mt-3 text-sm text-muted">{h.note}</p>}
              <div className="relative mt-auto flex items-center justify-between pt-5">
                {h.date ? <p className="font-mono text-xs text-subtle">{h.date}</p> : <span />}
                {h.href && <span className="inline-flex items-center gap-1 text-xs text-muted transition-colors group-hover:text-accent">Certificate <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>}
              </div>
            </MaybeLink>
          </li>
        ))}
      </ul>

      {/* Coding activity */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <div className="reveal card shine flex min-w-0 flex-col p-6" data-anim="left">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-medium text-fg">
              <LeetCodeIcon className="h-4 w-4" /> LeetCode
            </p>
            <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-muted hover:text-fg">
              Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-5 text-4xl font-semibold tracking-tight text-fg"><CountUp value={leetcode.total} /></p>
          <p className="text-sm text-muted">problems solved · {leetcode.activeDays} active days</p>
          <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              ["Easy", leetcode.easy],
              ["Medium", leetcode.medium],
              ["Hard", leetcode.hard],
            ].map(([k, v]) => (
              <div key={k} className="overflow-hidden rounded-lg bg-elevated pt-2.5 transition-transform duration-300 hover:-translate-y-0.5">
                <dt className="text-[11px] text-subtle">{k}</dt>
                <dd className="text-base font-semibold text-fg"><CountUp value={v as number} /></dd>
                <div aria-hidden="true" className="mt-2 h-1 bg-line">
                  <div className="bar-fill h-full bg-accent" style={{ width: `${Math.round(((v as number) / leetcode.total) * 100)}%` }} />
                </div>
              </div>
            ))}
          </dl>
          <ul className="mt-auto grid grid-cols-3 gap-2 pt-5" aria-label="LeetCode badges">
            {LEETCODE_BADGES.map((b) => (
              <li key={b.title} className="group flex flex-col items-center text-center">
                <Image src={b.image!} alt={`LeetCode ${b.title}`} width={72} height={72} className="h-16 w-16 drop-shadow-md transition-transform duration-700 [transform-style:preserve-3d] group-hover:-translate-y-1.5 group-hover:[transform:rotateY(360deg)] sm:h-[72px] sm:w-[72px]" />
                <span className="mt-1 text-[11px] leading-tight text-muted">{b.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal card flex min-w-0 flex-col p-6" data-anim="right">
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


        </div>
      </div>

      <div className="reveal card mt-4 p-6" data-anim="scale">
          <p className="flex items-center gap-2 text-sm font-medium text-fg">
            <GitMerge className="h-4 w-4 text-accent" aria-hidden="true" /> Merged open-source pull requests
          </p>
          <ul className="mt-3 grid text-sm md:grid-cols-2 md:gap-x-8">
            {OPEN_SOURCE_PRS.map((pr) => (
              <li key={pr.href}>
                <a href={pr.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-0.5 border-b border-line py-3 transition-transform duration-300 hover:translate-x-1">
                  <span className="truncate font-mono text-xs text-subtle">{pr.repo}</span>
                  <span className="text-muted transition-colors group-hover:text-accent">{pr.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-subtle">Also a Hacktoberfest 2024 and GSSoC 2025 contributor.</p>
      </div>

      {/* Certifications */}
      <h3 className="reveal mt-12 text-sm font-medium text-fg">Certifications</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATIONS.map((c, n) => (
          <BadgeCard key={c.title} b={c} Fallback={BadgeCheck} n={n} />
        ))}
      </ul>
    </Section>
  );
}
