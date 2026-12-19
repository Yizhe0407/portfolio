import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { timelineDashStyle } from "@/components/layout/SectionDivider";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { filterItemMotion } from "./filter-motion";
import NewStamp from "./NewStamp";

const dashDown = timelineDashStyle("to bottom");
const dashUp = timelineDashStyle("to top");

const lineClassName = "absolute left-1/2 w-0.5 -translate-x-1/2";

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
            "relative mt-[3px] h-3.5 w-3.5 rounded-[3px] border-2 border-ink sm:mt-0",
            isNew ? "bg-red" : "bg-white"
          );
          return (
            <motion.li
              key={project.id}
              {...filterItemMotion}
              layoutDependency={projects}
              className="grid grid-cols-[14px_1fr] gap-x-3.5 gap-y-2 sm:grid-cols-[auto_28px_1fr] sm:items-center sm:gap-0"
            >
              <time
                dateTime={project.yearMonth}
                className="col-start-2 row-start-1 font-comic text-sm leading-5 font-bold text-zinc-600 tabular-nums sm:col-start-1"
              >
                {project.yearMonth.replace("-", ".")}
              </time>

              <span
                aria-hidden="true"
                className="relative col-start-1 row-span-2 row-start-1 flex justify-center self-stretch sm:col-start-2 sm:row-span-1 sm:items-center"
              >
                {index > 0 ? (
                  <span
                    style={dashDown}
                    className={cn(lineClassName, "-top-6 h-[34px] sm:bottom-1/2 sm:h-auto")}
                  />
                ) : null}
                {index < projects.length - 1 ? (
                  <span style={dashUp} className={cn(lineClassName, "top-2.5 bottom-0 sm:top-1/2")} />
                ) : null}
                <span className={nodeClassName} />
              </span>

              <article className="comic comic-lift group relative col-start-2 row-start-2 flex min-w-0 items-center gap-4 rounded-card bg-white p-3 sm:col-start-3 sm:row-start-1">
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
