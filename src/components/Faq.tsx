import { FAQS } from "@/lib/site";

// Plain server-rendered section: the visible questions match the FAQPage schema.
export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-24 border-t border-zinc-900 bg-[#07070a]"
    >
      <div className="w-[92%] max-w-4xl mx-auto">
        <h2
          id="faq-heading"
          className="aurora-text font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight text-center mb-12"
        >
          FAQ
        </h2>
        <div className="space-y-4">
          {FAQS.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-2xl border border-zinc-800 bg-[#0d0d12]/75 p-5 open:border-zinc-700"
            >
              <summary className="cursor-pointer list-none font-semibold text-white tracking-wide flex justify-between items-center gap-4">
                <h3 className="text-base sm:text-lg">{q}</h3>
                <span aria-hidden className="text-zinc-500 transition-transform group-open:rotate-45 text-xl">+</span>
              </summary>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
