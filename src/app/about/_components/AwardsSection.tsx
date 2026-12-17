import { ChevronDown } from "lucide-react";

import { contests } from "@/data/contests";
import { cn } from "@/lib/utils";

const tilts = ["-rotate-2", "rotate-[1.5deg]", "rotate-1", "-rotate-[1.5deg]"];

const expandClassName =
  "[interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-y-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-250 open:details-content:h-auto motion-reduce:details-content:transition-none";

export default function AwardsSection() {
  return (
    <section>
      <h2 className="font-comic text-xl font-bold text-ink sm:text-2xl">Awards & Contests</h2>

      <div className="mt-6 grid items-start gap-5 sm:grid-cols-2">
        {contests.map((contest, index) => (
          <details
            key={`${contest.year}-${contest.title}`}
            className={cn(
              "comic comic-lift group rounded-card bg-white p-4 transition-transform open:rotate-0 motion-reduce:transition-none",
              expandClassName,
              tilts[index % tilts.length]
            )}
          >
            <summary className="flex list-none items-start justify-between gap-3 select-none [&::-webkit-details-marker]:hidden">
              <span className="flex flex-col gap-1">
                <span className="font-comic text-xs font-bold text-zinc-500">{contest.year}</span>
                <span className={cn("text-2xl font-bold", contest.place === 1 ? "text-red" : "text-ink")}>
                  {contest.rank}
                </span>
                <span className="text-sm leading-6 text-zinc-700">
                  {contest.title}
                  {contest.award ? `・${contest.award}` : null}
                </span>
              </span>
              {contest.highlights?.length ? (
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className="mt-1 shrink-0 text-zinc-500 transition group-open:rotate-180"
                />
              ) : null}
            </summary>
            {contest.highlights?.length ? (
              <ul className="mt-3 flex flex-col gap-2 border-t-2 border-dashed border-zinc-200 pt-3 text-sm leading-6 text-zinc-600">
                {contest.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </details>
        ))}
      </div>
    </section>
  );
}
