import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { LINKS, OPEN_SOURCE_PRS, PROFILE } from "@/data/content";
import { GitHubIcon, KaggleIcon, LeetCodeIcon, LinkedInIcon } from "./Icons";
import CountUp from "./motion/CountUp";
import HeroBackground from "./motion/HeroBackground";
import HeroPhoto from "./motion/HeroPhoto";
import Magnetic from "./motion/Magnetic";
import TypingRoles from "./motion/TypingRoles";

export const SOCIALS = [
  { label: "GitHub", href: LINKS.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: LINKS.leetcode, Icon: LeetCodeIcon },
  { label: "Kaggle", href: LINKS.kaggle, Icon: KaggleIcon },
];

const d = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

export default function Hero({ leetcodeSolved, contributions }: { leetcodeSolved: number; contributions: number | null }) {
  const stats = [
    { value: leetcodeSolved, label: "LeetCode problems solved" },
    ...(contributions ? [{ value: contributions, label: "GitHub contributions, last 12 months" }] : []),
    { value: OPEN_SOURCE_PRS.length, label: "Merged open-source PRs" },
    { value: 4, label: "Internships (2 research)" },
  ];

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
      <HeroBackground />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs text-muted backdrop-blur" style={d(0)}>
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Open to SDE and ML roles
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-6xl" aria-label={PROFILE.name}>
            {PROFILE.name.split("").map((ch, i) => (
              <span key={i} aria-hidden="true" className="char" style={{ "--c": i } as React.CSSProperties}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </h1>

          <p className="hero-in mt-4 min-h-[1.75rem] text-lg font-medium text-fg/90 sm:text-xl" style={d(450)}>
            <TypingRoles roles={PROFILE.roles} />
          </p>

          <p className="hero-in mt-5 text-base leading-relaxed text-muted sm:text-lg" style={d(550)}>{PROFILE.intro}</p>

          <p className="hero-in mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-subtle" style={d(650)}>
            <span>B.Tech CSE (AI &amp; DS), {PROFILE.education.short} · {PROFILE.education.status}</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {PROFILE.location}</span>
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={d(750)}>
            <Magnetic>
              <a href="#projects" className="btn-primary group">
                View projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={LINKS.resume} download className="btn-secondary group">
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" /> Download résumé
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-secondary group">
                <Mail className="h-4 w-4 transition-transform group-hover:-rotate-12" aria-hidden="true" /> Contact
              </a>
            </Magnetic>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Profiles">
            {SOCIALS.map(({ label, href, Icon }, i) => (
              <li key={label} className="hero-in" style={d(850 + i * 70)}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile`}
                  title={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface/70 text-muted backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <HeroPhoto />
      </div>

      <dl className="container-page relative mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="hero-in card shine flex flex-col bg-surface/70 p-4 backdrop-blur transition-transform duration-300 hover:-translate-y-1" style={d(950 + i * 90)}>
            <dt className="order-2 mt-1 text-xs text-muted">{s.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
