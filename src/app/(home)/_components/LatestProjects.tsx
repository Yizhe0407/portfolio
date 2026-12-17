"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/project/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { outlineButtonVariants } from "@/components/ui/button";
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
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
          <h2 className="font-comic text-2xl font-bold text-ink sm:text-3xl">Latest projects</h2>
          <Link href="/project" className={outlineButtonVariants({ size: "sm" })}>
            View all projects
            <ArrowRight size={14} />
          </Link>
        </div>
      </AnimatedSection>

      <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-2">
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
