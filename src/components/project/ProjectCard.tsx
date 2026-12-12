import Image from "next/image";
import type { ElementType } from "react";
import { ChevronRight } from "lucide-react";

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

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 transition-colors hover:border-zinc-400 has-focus-visible:border-zinc-400 has-focus-visible:ring-2 has-focus-visible:ring-zinc-300",
        className
      )}
    >
      {project.imageSrc ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt ?? project.title}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 500px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col gap-3 px-0.5">
        <div className="flex flex-col gap-1.5">
          <TitleTag className="flex items-start justify-between gap-2 text-[15px] font-semibold text-zinc-900 sm:text-[17px] lg:text-lg">
            {/* after 撐滿整張卡片，整張可點但只有標題是按鈕 */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpen(project)}
              className="text-left outline-none after:absolute after:inset-0 after:rounded-2xl"
            >
              {project.title}
            </button>
            <ChevronRight
              aria-hidden="true"
              size={18}
              className="mt-1 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-900"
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
