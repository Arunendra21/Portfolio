import { ArrowUpRight, Download, Mail } from "lucide-react";
import { LINKS } from "@/data/content";
import { SOCIALS } from "./Hero";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-20 sm:py-24">
      <div className="container-page">
        <div className="reveal card flex flex-col gap-8 p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="section-title">Let&apos;s talk</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              I&apos;m looking for software engineering and ML roles. If you&apos;re hiring, working on something
              interesting, or want to talk about a project here, email me.
            </p>
            <a href={`mailto:${LINKS.email}`} className="mt-6 inline-block break-all text-lg font-medium text-fg underline decoration-line underline-offset-4 hover:decoration-accent sm:text-xl">
              {LINKS.email}
            </a>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={`mailto:${LINKS.email}`} className="btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" /> Send an email
            </a>
            <a href={LINKS.resume} download className="btn-secondary">
              <Download className="h-4 w-4" aria-hidden="true" /> Download résumé
            </a>
          </div>
        </div>
        <ul className="reveal mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {SOCIALS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
                {label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
