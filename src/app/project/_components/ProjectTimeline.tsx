import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { dashColor, dashedRuleStyle } from "@/components/layout/SectionDivider";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { filterItemMotion } from "./filter-motion";
import NewStamp from "./NewStamp";

const verticalDash = dashedRuleStyle(dashColor, 8, 10, "to bottom");

const lineClassName = "absolute left-[6px] w-0.5 sm:left-[91px]";

type ProjectTimelineProps = {
  projects: Project[];
  newestId?: string;
  onOpen: (project: Project) => void;
};

export default function ProjectTimeline({ projects, newestId, onOpen }: ProjectTimelineProps) {
  return (
    <ol className="relative flex flex-col gap-6">
      <AnimatePresence mode="popLayout" initial={false}>
        {projects.map((project, index) => {
          const isNew = project.id === newestId;
          const nodeClassName = cn(
            "h-3.5 w-3.5 rounded-[3px] border-2 border-ink",
            isNew ? "bg-red" : "bg-white"
          );
          return (
            <motion.li
              key={project.id}
              {...filterItemMotion}
              layoutDependency={projects}
              className="relative flex flex-col gap-2 pl-7 sm:flex-row sm:items-center sm:gap-0 sm:pl-0"
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  style={verticalDash}
                  className={cn(lineClassName, "-top-6 h-[34px] sm:h-[calc(50%+1.5rem)]")}
                />
              ) : null}
              {index < projects.length - 1 ? (
                <span
                  aria-hidden="true"
                  style={verticalDash}
                  className={cn(lineClassName, "top-2.5 -bottom-6 sm:top-1/2")}
                />
              ) : null}

              <time
                dateTime={project.yearMonth}
                className="relative font-comic text-sm leading-5 font-bold text-zinc-600 sm:w-[78px] sm:shrink-0 sm:text-right"
              >
                <span
                  aria-hidden="true"
                  className={cn(nodeClassName, "absolute top-[3px] -left-7 sm:hidden")}
                />
                {project.yearMonth.replace("-", ".")}
              </time>
              <span aria-hidden="true" className="relative hidden w-7 shrink-0 justify-center sm:flex">
                <span className={nodeClassName} />
              </span>

              <article className="comic comic-lift group relative flex min-w-0 flex-1 items-center gap-4 rounded-card bg-white p-3">
                {project.imageSrc ? (
                  <div className="relative hidden aspect-video w-36 shrink-0 overflow-hidden rounded-box border border-zinc-200 bg-zinc-100 sm:block">
                    <Image
                      src={project.imageSrc}
                      alt={project.imageAlt ?? project.title}
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <h2 className="flex items-start justify-between gap-2 text-[15px] font-semibold text-ink sm:text-base">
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
                      className="mt-0.5 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-red"
                    />
                  </h2>
                  <p className="line-clamp-2 text-[13px] leading-6 text-zinc-500">{project.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="muted" size="sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                {isNew ? <NewStamp /> : null}
              </article>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ol>
  );
}
