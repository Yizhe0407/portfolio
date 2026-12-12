"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/project/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useProjectDialog } from "@/hooks/use-project-dialog";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";

const ProjectDialog = dynamic(
  () => import("@/components/project/ProjectDialog"),
  { ssr: false }
);

const ALL = "All";

const sortedProjects = [...projects].sort((a, b) =>
  b.yearMonth.localeCompare(a.yearMonth)
);

const tagCounts = new Map<string, number>();
for (const tag of sortedProjects.flatMap((p) => p.tech)) {
  tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
}

const tagsByCount = [...tagCounts.entries()].sort(([, a], [, b]) => b - a);
const sharedTags = tagsByCount.filter(([, count]) => count > 1).map(([tag]) => tag);
const otherTags = tagsByCount.filter(([, count]) => count === 1).map(([tag]) => tag);

const chipClassName =
  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors";
const idleChipClassName =
  "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-700";

export default function ProjectsSection() {
  const { activeProject, open, openProject, closeProject } = useProjectDialog();
  const [activeTag, setActiveTag] = useState(ALL);
  const [showAllTags, setShowAllTags] = useState(false);

  const visibleTags = showAllTags
    ? [ALL, ...sharedTags, ...otherTags]
    : [ALL, ...sharedTags, ...(otherTags.includes(activeTag) ? [activeTag] : [])];

  const filtered =
    activeTag === ALL
      ? sortedProjects
      : sortedProjects.filter((p) => p.tech.includes(activeTag));

  return (
    <>
      <AnimatedSection>
        <div className="flex flex-wrap gap-2 pb-2">
          {visibleTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={cn(
                chipClassName,
                activeTag === tag
                  ? "border-zinc-400 bg-zinc-200 text-zinc-900 font-bold"
                  : idleChipClassName
              )}
            >
              {tag}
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
      </AnimatedSection>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-16 text-center text-sm text-zinc-400"
          >
            No projects found for &ldquo;{activeTag}&rdquo;
          </motion.p>
        ) : (
          <motion.div layout className="grid gap-5 lg:grid-cols-2">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onOpen={openProject} titleAs="h2" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectDialog
        open={open}
        project={activeProject}
        onClose={closeProject}
      />
    </>
  );
}
