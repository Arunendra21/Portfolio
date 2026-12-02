import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { LINKS, PROFILE } from "@/data/content";
import { GitHubIcon, KaggleIcon, LeetCodeIcon, LinkedInIcon } from "./Icons";

export const SOCIALS = [
  { label: "GitHub", href: LINKS.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: LINKS.leetcode, Icon: LeetCodeIcon },
  { label: "Kaggle", href: LINKS.kaggle, Icon: KaggleIcon },
];

export default function Hero() {
  return (
    <section id="top" className="pb-20 pt-12 sm:pb-28 sm:pt-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Open to SDE and ML roles
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-6xl">{PROFILE.name}</h1>

          <p className="mt-4 text-lg font-medium text-fg/90 sm:text-xl">
            {PROFILE.roles.join(" · ")}
          </p>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{PROFILE.intro}</p>

          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-subtle">
            <span>
              B.Tech CSE (AI &amp; DS), {PROFILE.education.short} · {PROFILE.education.status}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {PROFILE.location}
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={LINKS.resume} download className="btn-secondary">
              <Download className="h-4 w-4" aria-hidden="true" /> Download résumé
            </a>
            <a href={`mailto:${LINKS.email}`} className="btn-secondary">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email me
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Profiles">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile`}
                  title={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-fg/30 hover:text-fg"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto h-64 w-52 shrink-0 overflow-hidden rounded-2xl border border-line bg-elevated sm:h-80 sm:w-64 lg:mx-0">
          <Image
            src="/arunendra_photo.webp"
            alt="Portrait of Arunendra Tripathi"
            fill
            priority
            sizes="(min-width: 640px) 256px, 208px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
