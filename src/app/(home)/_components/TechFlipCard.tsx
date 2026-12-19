import { useRef } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IconType } from "react-icons";

import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import { projectsHref } from "@/lib/pages";
import { cn } from "@/lib/utils";

// The icon inherits these fade vars, so the tint and icon color fade in and out together
const cardClassName =
  "comic flex h-[140px] w-[140px] select-none flex-col items-center justify-center gap-4 rounded-card bg-white [--fade-time:1000ms] [--fade-delay:700ms] transition-colors duration-(--fade-time) delay-(--fade-delay) hover:bg-[color-mix(in_srgb,var(--brand-color)_8%,white)] hover:[--fade-time:300ms] hover:[--fade-delay:0ms] lg:h-[160px] lg:w-[160px]";

const backRowClassName =
  "flex w-full flex-1 items-center justify-center gap-1 rounded-box px-1 transition-colors hover:bg-white/15 focus-visible:bg-white/15";

const visibleCount = 2;

type TechFlipCardProps = {
  label: string;
  Icon: IconType;
  color: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onOpenProject: (project: Project) => void;
};

export default function TechFlipCard({
  label,
  Icon,
  color,
  open,
  onOpen,
  onClose,
  onOpenProject,
}: TechFlipCardProps) {
  const frontRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const usedIn = projects.filter((project) => project.tech.includes(label));
  const hiddenCount = usedIn.length - visibleCount;
  const brandColor = { "--brand-color": color } as CSSProperties;

  const front = (
    <>
      <Icon className="text-[44px] text-ink transition-colors duration-(--fade-time) delay-(--fade-delay) group-hover:text-[var(--brand-color)] lg:text-[56px]" />
      <span className="font-comic text-[16px] font-bold text-ink lg:text-[18px]">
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

  // flushSync: the side taking focus must be rendered and enabled first
  const flipOpen = () => {
    flushSync(onOpen);
    backRef.current?.focus({ preventScroll: true });
  };

  const flipBack = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    flushSync(onClose);
    frontRef.current?.focus({ preventScroll: true });
  };

  return (
    <div data-tech-card className="relative">
      <button
        ref={frontRef}
        type="button"
        inert={open}
        onClick={flipOpen}
        aria-expanded={open}
        aria-label={`${label}, show related projects`}
        style={brandColor}
        className={cn(cardClassName, "comic-lift group relative")}
      >
        {front}
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 h-2 w-2 rounded-full bg-red"
        />
      </button>

      {open ? (
        <div
          // Fades with a transition: the marquee pauses every div animation inside it while hovered
          ref={backRef}
          role="group"
          tabIndex={-1}
          onKeyDown={flipBack}
          aria-label={`Projects using ${label}`}
          className="absolute inset-0 flex select-none flex-col rounded-card bg-ink p-1 text-sm font-semibold text-white outline-none transition-opacity duration-150 motion-safe:starting:opacity-0 lg:text-[15px]"
        >
          {usedIn.slice(0, visibleCount).map((project) => (
            <button
              key={project.id}
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpenProject(project)}
              className={backRowClassName}
            >
              {project.shortTitle}
            </button>
          ))}
          {hiddenCount > 0 ? (
            <Link
              href={projectsHref(label)}
              className={cn(backRowClassName, "text-[13px] font-normal text-zinc-300 hover:text-white")}
            >
              +{hiddenCount} more
              <ArrowRight aria-hidden="true" size={12} />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
