"use client";

import { useState } from "react";
import type { ElementType, PointerEvent } from "react";
import { ChevronRight } from "lucide-react";

import CardPreview from "@/components/project/CardPreview";
import { getProjectImages } from "@/data/projects";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const visibleTechCount = 3;

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
  titleAs?: "h2" | "h3";
  className?: string;
};

export default function ProjectCard({
  project,
  onOpen,
  titleAs = "h3",
  className,
}: ProjectCardProps) {
  const TitleTag: ElementType = titleAs;
  const hiddenTechCount = project.tech.length - visibleTechCount;
  const images = getProjectImages(project);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || images.length < 2) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const position = Math.floor(((event.clientX - left) / width) * images.length);
    setHovered(true);
    setIndex(Math.min(images.length - 1, Math.max(0, position)));
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setIndex(0)}
      className={cn(
        "comic comic-lift group relative flex h-full flex-col gap-3 rounded-card bg-white p-3.5",
        className
      )}
    >
      {images.length > 0 ? <CardPreview images={images} index={index} loadAll={hovered} /> : null}

      <div className="flex flex-1 flex-col gap-3 px-0.5">
        <div className="flex flex-col gap-1.5">
          <TitleTag className="flex items-start justify-between gap-2 text-[15px] font-semibold text-ink sm:text-[17px] lg:text-lg">
            {/* after 撐滿整張卡片，整張可點但只有標題是按鈕 */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpen(project)}
              className="text-left outline-none after:absolute after:inset-0 after:rounded-card"
            >
              {project.title}
            </button>
            <ChevronRight
              aria-hidden="true"
              size={18}
              className="mt-1 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-red"
            />
          </TitleTag>
          <p className="line-clamp-2 text-[13px] leading-6 text-zinc-500 sm:text-sm">
            {project.summary}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.tech.slice(0, visibleTechCount).map((tech) => (
            <Badge key={tech} variant="muted" size="sm">
              {tech}
            </Badge>
          ))}
          {hiddenTechCount > 0 ? (
            <Badge variant="muted" size="sm">
              +{hiddenTechCount}
            </Badge>
          ) : null}
        </div>
      </div>
    </article>
  );
}
