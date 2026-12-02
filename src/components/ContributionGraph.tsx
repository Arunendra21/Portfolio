import type { ContributionDay } from "@/lib/live";
import CountUp from "./motion/CountUp";

const LEVEL = ["bg-elevated", "bg-accent/25", "bg-accent/50", "bg-accent/75", "bg-accent"];

export default function ContributionGraph({ days, total }: { days: ContributionDay[]; total: number }) {
  // Pad the start so the first column begins on Sunday, like GitHub's calendar.
  const first = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells: (ContributionDay | null)[] = [...Array(first).fill(null), ...days];
  const from = days[0].date;
  const to = days[days.length - 1].date;

  // Real figures derived from the same calendar data
  const active = days.filter((d) => d.count > 0).length;
  let longest = 0, run = 0;
  for (const d of days) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  const best = days.reduce((m, d) => (d.count > m.count ? d : m), days[0]);
  const bestLabel = new Date(best.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const facts = [
    { k: "Active days", v: active, suffix: "" },
    { k: "Longest streak", v: longest, suffix: " days" },
    { k: `Busiest day (${bestLabel})`, v: best.count, suffix: "" },
  ];

  return (
    <figure className="min-w-0">
      <div className="overflow-x-auto pb-1 [direction:rtl] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          className="grid w-max grid-flow-col grid-rows-7 gap-[2.5px] [direction:ltr]"
          role="img"
          aria-label={`${total} GitHub contributions between ${from} and ${to}`}
        >
          {cells.map((d, i) => (
            <span
              key={i}
              className={`cell h-[9px] w-[9px] rounded-[2px] transition-transform hover:scale-150 ${d ? LEVEL[d.level] : "bg-transparent"}`}
              style={{ "--col": Math.floor(i / 7) } as React.CSSProperties}
              title={d ? `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}` : undefined}
            />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-subtle">
        <span>
          <CountUp value={total} /> contributions in the last 12 months
        </span>
        <span className="flex items-center gap-1" aria-hidden="true">
          Less {LEVEL.map((c) => <span key={c} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />)} More
        </span>
      </figcaption>
      <dl className="mt-5 grid grid-cols-3 gap-2">
        {facts.map((f) => (
          <div key={f.k} className="rounded-lg bg-elevated px-3 py-2.5 transition-transform duration-300 hover:-translate-y-0.5">
            <dt className="text-[11px] leading-tight text-subtle">{f.k}</dt>
            <dd className="mt-1 text-base font-semibold text-fg"><CountUp value={f.v} suffix={f.suffix} /></dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
