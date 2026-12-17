"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import ProjectCard from "@/components/project/ProjectCard";
import NewStamp from "./NewStamp";
import ProjectTimeline from "./ProjectTimeline";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useProjectDialog } from "@/hooks/use-project-dialog";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";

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

// 每個專案都有的標籤篩不出東西，不列出
const tagsByCount = [...tagCounts.entries()]
  .filter(([, count]) => count < projects.length)
  .sort(([, a], [, b]) => b - a);
const commonTags = tagsByCount.filter(([, count]) => count >= COMMON_TAG_MIN).map(([tag]) => tag);
const otherTags = tagsByCount.filter(([, count]) => count < COMMON_TAG_MIN).map(([tag]) => tag);

const chipClassName =
  "select-none rounded-full border-2 px-4 py-1.5 text-xs font-semibold transition-colors";
const idleChipClassName =
  "border-ink bg-white text-ink hover:border-red";

export default function ProjectsSection() {
  const { activeProject, open, openProject, closeProject } = useProjectDialog();
  const [activeTag, setActiveTag] = useState(ALL);
  const [showAllTags, setShowAllTags] = useState(false);
  const [view, setView] = useState<(typeof views)[number]["id"]>("timeline");
  const newestId = sortedProjects[0]?.id;

  const visibleTags = showAllTags
    ? [ALL, ...commonTags, ...otherTags]
    : [ALL, ...commonTags, ...(otherTags.includes(activeTag) ? [activeTag] : [])];

  const filtered =
    activeTag === ALL
      ? sortedProjects
      : sortedProjects.filter((p) => p.tech.includes(activeTag));

  return (
    <>
      <AnimatedSection className="flex flex-col gap-10 motion-safe:delay-60 sm:gap-12">
        <div className="flex flex-col-reverse gap-4 pb-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {visibleTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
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
          {otherTags.length > 0 ? (
            <button
              type="button"
              onClick={() => setShowAllTags((value) => !value)}
              aria-expanded={showAllTags}
              className={cn(chipClassName, idleChipClassName, "border-dashed")}
            >
              {showAllTags ? "Less" : `More (${otherTags.length})`}
            </button>
          ) : null}
        </div>

        <div role="group" aria-label="View" className="comic flex w-fit shrink-0 overflow-hidden rounded-box">
          {views.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={cn(
                "h-9 select-none px-4 text-xs font-bold transition-colors not-first:border-l-2 not-first:border-ink",
                view === id ? "bg-ink text-white" : "bg-white text-ink hover:bg-zinc-100"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        </div>

        {/* 換標籤時用 key 重新掛載來淡入，不做位移動畫，卡片才不會互相飛越 */}
        <div
          key={`${activeTag}-${view}`}
          className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
        >
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-zinc-500">
              No projects found for &ldquo;{activeTag}&rdquo;
            </p>
          ) : view === "timeline" ? (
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
