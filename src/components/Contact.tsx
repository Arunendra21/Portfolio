import { ArrowUpRight, Download, Mail } from "lucide-react";
import { LINKS } from "@/data/content";
import { SOCIALS } from "./Hero";
import Magnetic from "./motion/Magnetic";
import TerminalContact from "./motion/TerminalContact";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[28rem] w-[56rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="reveal" data-anim="left">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="section-title">Let&apos;s talk</h2>
          <span className="heading-line" aria-hidden="true" />
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            I&apos;m looking for software engineering and ML roles. If you&apos;re hiring, working on something
            interesting, or want to talk about a project here, send a message or email me.
          </p>
          <a href={`mailto:${LINKS.email}`} className="mt-6 inline-block break-all text-lg font-medium text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-accent sm:text-xl">
            {LINKS.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a href={`mailto:${LINKS.email}`} className="btn-primary"><Mail className="h-4 w-4" aria-hidden="true" /> Email me</a>
            </Magnetic>
            <Magnetic>
              <a href={LINKS.resume} download className="btn-secondary"><Download className="h-4 w-4" aria-hidden="true" /> Download résumé</a>
            </Magnetic>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {SOCIALS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-accent">
                  {label} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal" data-anim="right">
          <TerminalContact />
        </div>
      </div>
    </section>
  );
}
