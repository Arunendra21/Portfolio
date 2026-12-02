import type { ContributionDay } from "@/lib/live";
import CountUp from "./motion/CountUp";

const LEVEL = ["bg-elevated", "bg-accent/25", "bg-accent/50", "bg-accent/75", "bg-accent"];

export default function ContributionGraph({ days, total }: { days: ContributionDay[]; total: number }) {
  // Pad the start so the first column begins on Sunday, like GitHub's calendar.
  const first = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells: (ContributionDay | null)[] = [...Array(first).fill(null), ...days];
  const from = days[0].date;
  const to = days[days.length - 1].date;

  return (
    <figure className="min-w-0">
      <div className="overflow-x-auto pb-2">
        <div
          className="grid w-max grid-flow-col grid-rows-7 gap-[3px]"
          role="img"
          aria-label={`${total} GitHub contributions between ${from} and ${to}`}
        >
          {cells.map((d, i) => (
            <span
              key={i}
              className={`cell h-[10px] w-[10px] rounded-[2px] transition-transform hover:scale-150 ${d ? LEVEL[d.level] : "bg-transparent"}`}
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
    </figure>
  );
}
