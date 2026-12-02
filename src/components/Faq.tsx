import { FAQS } from "@/lib/site";
import Section from "./Section";

// Visible questions match the FAQPage structured data.
export default function Faq() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Quick answers">
      <div className="reveal max-w-3xl divide-y divide-line border-y border-line">
        {FAQS.map(({ q, a }) => (
          <details key={q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-fg [&::-webkit-details-marker]:hidden">
              <h3 className="text-base">{q}</h3>
              <span aria-hidden="true" className="text-xl leading-none text-subtle transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
