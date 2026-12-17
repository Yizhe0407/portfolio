"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import ProjectCard from "@/components/project/ProjectCard";
import NewStamp from "./NewStamp";
import ProjectTimeline from "./ProjectTimeline";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useProjectDialog } from "@/hooks/use-project-dialog";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { projectsHref } from "@/lib/pages";

const ProjectDialog = dynamic(
  () => import("@/components/project/ProjectDialog"),
  { ssr: false }
);

const ALL = "All";
const COMMON_TAG_MIN = 3;

const views = [
  { id: "timeline", label: "Timeline" },
  { id: "grid", label: "Grid" },
] as const;

const sortedProjects = [...projects].sort((a, b) =>
  b.yearMonth.localeCompare(a.yearMonth)
);

const tagCounts = new Map<string, number>();
for (const tag of sortedProjects.flatMap((p) => p.tech)) {
  tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
}

const commonTags = [...tagCounts.entries()]
  .filter(([, count]) => count >= COMMON_TAG_MIN && count < projects.length)
  .sort(([, a], [, b]) => b - a)
  .map(([tag]) => tag);

const chipClassName =
  "select-none rounded-full border-2 px-3 py-1.5 text-xs font-semibold transition-colors";
const idleChipClassName =
  "border-ink bg-white text-ink hover:border-red";

export default function ProjectsSection() {
  const tech = useSearchParams().get("tech");
  const activeTag = tech && tagCounts.has(tech) ? tech : ALL;
  const { activeProject, open, openProject, closeProject } = useProjectDialog();
  const [view, setView] = useState<(typeof views)[number]["id"]>("timeline");
  const newestId = sortedProjects[0]?.id;

  const visibleTags = [...new Set([ALL, ...commonTags, activeTag])];

  const filtered =
    activeTag === ALL
      ? sortedProjects
      : sortedProjects.filter((p) => p.tech.includes(activeTag));

  const selectTag = (tag: string) => {
    window.history.replaceState(null, "", tag === ALL ? window.location.pathname : projectsHref(tag));
  };

  return (
    <>
      <AnimatedSection className="flex flex-col gap-10 motion-safe:delay-60 sm:gap-12">
        <div className="flex flex-col-reverse gap-4 pb-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => selectTag(tag)}
              className={cn(
                chipClassName,
                activeTag === tag
                  ? "border-ink bg-ink text-white"
                  : idleChipClassName
              )}
            >
              {tag}
              {tag !== ALL ? (
                <span className="ml-1.5 opacity-60">{tagCounts.get(tag)}</span>
              ) : null}
            </button>
          ))}
        </div>

        <div role="group" aria-label="View" className="comic flex w-fit shrink-0 overflow-hidden rounded-box">
          {views.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={cn(
                "h-7 select-none px-4 text-xs font-bold transition-colors not-first:border-l-2 not-first:border-ink",
                view === id ? "bg-ink text-white" : "bg-white text-ink hover:bg-zinc-100"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        </div>

        <div
          key={`${activeTag}-${view}`}
          className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
        >
          {view === "timeline" ? (
            <ProjectTimeline projects={filtered} newestId={newestId} onOpen={openProject} />
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {filtered.map((project) => (
                <div key={project.id} className="relative">
                  <ProjectCard project={project} onOpen={openProject} titleAs="h2" />
                  {project.id === newestId ? <NewStamp /> : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </AnimatedSection>

      <ProjectDialog
        open={open}
        project={activeProject}
        onClose={closeProject}
      />
    </>
  );
}
