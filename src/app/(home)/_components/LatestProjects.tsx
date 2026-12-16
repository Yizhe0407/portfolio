"use client";

import dynamic from "next/dynamic";
import ProjectCard from "@/components/project/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useProjectDialog } from "@/hooks/use-project-dialog";
import { latestProjects } from "@/data/projects";

const ProjectDialog = dynamic(
  () => import("@/components/project/ProjectDialog"),
  { ssr: false }
);

export default function LatestProjectsSection() {
  const { activeProject, open, openProject, closeProject } = useProjectDialog();

  return (
    <>
      <AnimatedSection>
      <section className="mx-auto flex max-w-xl flex-col items-center gap-3 text-center sm:gap-4">
        <div className="space-y-3">
          <h2 className="font-comic text-2xl font-bold text-ink sm:text-3xl">
            Check out my latest projects
          </h2>
          <p className="text-sm leading-6 text-zinc-500 sm:text-base">
            The two projects I&apos;ve worked on most recently.
          </p>
        </div>
      </section>
      </AnimatedSection>

      <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-2">
        {latestProjects.map((project, index) => (
          <AnimatedSection key={project.id} className={index > 0 ? "motion-safe:delay-80" : undefined}>
            <ProjectCard project={project} onOpen={openProject} />
          </AnimatedSection>
        ))}
      </div>

      <ProjectDialog
        open={open}
        project={activeProject}
        onClose={closeProject}
      />
    </>
  );
}
