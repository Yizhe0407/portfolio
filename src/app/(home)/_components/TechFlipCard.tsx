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

const cardClassName =
  "comic flex h-[108px] w-[108px] select-none flex-col items-center justify-center gap-2 rounded-card bg-white md:h-[140px] md:w-[140px] md:gap-4 lg:h-[160px] lg:w-[160px]";

const backRowClassName =
  "flex w-full flex-1 cursor-pointer items-center justify-center gap-1 rounded-box px-1 transition-colors hover:bg-white/15 focus-visible:bg-white/15";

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
        className={cn(cardClassName, "comic-lift group relative cursor-pointer")}
      >
        {front}
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red md:top-3 md:right-3"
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
          className="absolute inset-0 flex select-none flex-col rounded-card bg-ink outline-none p-2 text-[13px] font-semibold text-white transition-opacity duration-150 motion-safe:starting:opacity-0 md:p-3 md:text-sm lg:text-[15px]"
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
              className={cn(backRowClassName, "text-xs font-normal text-zinc-300 hover:text-white md:text-[13px]")}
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
