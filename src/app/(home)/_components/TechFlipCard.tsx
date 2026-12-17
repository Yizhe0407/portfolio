import type { CSSProperties } from "react";
import type { IconType } from "react-icons";

import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const cardClassName =
  "comic flex h-[108px] w-[108px] select-none flex-col items-center justify-center gap-2 rounded-card bg-white md:h-[140px] md:w-[140px] md:gap-4 lg:h-[160px] lg:w-[160px]";

type TechFlipCardProps = {
  label: string;
  Icon: IconType;
  color: string;
  open: boolean;
  onToggle: () => void;
};

export default function TechFlipCard({ label, Icon, color, open, onToggle }: TechFlipCardProps) {
  const usedIn = projects.filter((project) => project.tech.includes(label));
  const listed = usedIn.slice(0, usedIn.length > 3 ? 2 : 3);
  const brandColor = { "--brand-color": color } as CSSProperties;

  const front = (
    <>
      <Icon className="text-[32px] text-ink transition-colors duration-1000 delay-700 group-hover:text-[var(--brand-color)] group-hover:delay-0 group-hover:duration-300 md:text-[44px] lg:text-[56px]" />
      <span className="font-comic text-[13px] font-bold text-ink md:text-[16px] lg:text-[18px]">
        {label}
      </span>
    </>
  );

  if (usedIn.length === 0) {
    return (
      <div style={brandColor} className={cn(cardClassName, "group")}>
        {front}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label={open ? `${label}: ${usedIn.map((p) => p.title).join(", ")}` : `${label}, show related projects`}
      style={brandColor}
      className={cn(cardClassName, "group relative cursor-pointer", open ? "bg-ink" : "comic-lift")}
    >
      {open ? (
        <span className="flex flex-col items-center gap-1.5 px-2 text-center text-white motion-safe:animate-in motion-safe:fade-in">
          <span className="text-[11px] text-zinc-300 md:text-xs">Used in {usedIn.length} {usedIn.length === 1 ? "project" : "projects"}</span>
          {listed.map((project) => (
            <span key={project.id} className="line-clamp-1 text-[11px] leading-4 md:text-[13px] md:leading-5">
              {project.title}
            </span>
          ))}
          {usedIn.length > listed.length ? (
            <span className="text-[11px] text-zinc-300 md:text-xs">+{usedIn.length - listed.length} more</span>
          ) : null}
        </span>
      ) : (
        <>
          {front}
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red md:top-3 md:right-3"
          />
        </>
      )}
    </button>
  );
}
