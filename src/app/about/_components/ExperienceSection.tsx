import { dashColor, dashedRuleStyle } from "@/components/layout/SectionDivider";
import { resumeExperience } from "@/data/resume";
import { cn } from "@/lib/utils";

const verticalDash = dashedRuleStyle(dashColor, 8, 10, "to bottom");

// 每項畫上下兩段線，只連到方塊中心（top-3），頭尾不會多出一截
const lineClassName = "absolute -left-[29px] w-0.5";

export default function ExperienceSection() {
  return (
    <section>
      <h2 className="font-comic text-xl font-bold text-ink sm:text-2xl">Experience</h2>

      <ol className="mt-6 flex flex-col gap-8 pl-9">
        {resumeExperience.map((experience, index) => (
          <li key={experience.role} className="relative">
            {index > 0 ? (
              <span aria-hidden="true" style={verticalDash} className={cn(lineClassName, "-top-8 h-11")} />
            ) : null}
            {index < resumeExperience.length - 1 ? (
              <span aria-hidden="true" style={verticalDash} className={cn(lineClassName, "top-3 -bottom-8")} />
            ) : null}
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1 -left-9 h-4 w-4 rounded-[3px] border-2 border-ink",
                index === 0 ? "bg-red" : "bg-white"
              )}
            />
            <p className="font-comic text-[13px] font-bold text-zinc-600">
              {experience.start} - {experience.end}
            </p>
            <p className="mt-1 text-base font-semibold text-ink sm:text-lg">{experience.role}</p>
            <p className="text-sm text-zinc-500">{experience.org}</p>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-6 text-zinc-600">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
