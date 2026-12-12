import { Github, Globe2, X } from "lucide-react";
import { ScrollArea } from "radix-ui";

import { Badge } from "@/components/ui/badge";
import { outlineButtonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";
import ProjectGallery from "@/components/project/ProjectGallery";
import type { Project } from "@/data/projects";

const closeButtonClassName =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900";

type ProjectDialogProps = {
  project: Project | null;
  open: boolean;
  onClose: () => void;
};

const titleClassName = "text-xl font-semibold text-zinc-900 sm:text-2xl";

export default function ProjectDialog({
  project,
  open,
  onClose,
}: ProjectDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 640px)");

  if (!project) return null;

  const hasGithubLink = Boolean(project.githubUrl);
  const hasLiveLink = Boolean(project.liveUrl);
  const actionButtons =
    hasGithubLink || hasLiveLink ? (
      <div className="flex flex-wrap gap-3">
        {hasGithubLink ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={outlineButtonVariants()}
          >
            <Github size={16} />
            View on GitHub
          </a>
        ) : null}
        {hasLiveLink ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className={outlineButtonVariants()}
          >
            <Globe2 size={16} />
            Visit Website
          </a>
        ) : null}
      </div>
    ) : null;

  const projectDetails = (
    <div className="flex flex-col gap-5">
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-zinc-900 sm:text-base">
          About the Project
        </h4>
        <div>
          <p className="text-sm leading-7 text-zinc-500 sm:text-base">
            {project.about}
          </p>
          {project.highlights?.length ? (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-500">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Badge key={tech} variant="muted">
            {tech}
          </Badge>
        ))}
      </div>
    </div>
  );

  const projectBody = (
    <ScrollArea.Root type="scroll" className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <ScrollArea.Viewport className="min-h-0 flex-1">
        <div className="flex flex-col gap-5 px-5 pb-6 sm:gap-6 sm:px-6">
          <ProjectGallery key={project.id} project={project} />
          {projectDetails}
          {actionButtons}
        </div>
      </ScrollArea.Viewport>
      {/* 底部留一個圓角的高度，捲軸才不會超出 Dialog 的圓角 */}
      <ScrollArea.Scrollbar
        orientation="vertical"
        className="mr-1 mb-[var(--dialog-radius)] flex w-2.5 touch-none p-0.5 select-none data-[state=hidden]:animate-out data-[state=hidden]:fade-out-0 data-[state=visible]:animate-in data-[state=visible]:fade-in-0"
      >
        <ScrollArea.Thumb className="relative flex-1 rounded-full bg-zinc-300" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );

  const handleOpenChange = (value: boolean) => {
    if (!value) onClose();
  };

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          className="flex max-h-[85dvh] flex-col gap-0 rounded-[var(--dialog-radius)] p-0 [--dialog-radius:1.5rem] sm:max-w-[min(48rem,100%_-_2rem)]"
          showCloseButton={false}
        >
          <div className="flex shrink-0 items-center justify-between gap-4 px-5 pb-4 pt-5 sm:px-6">
            <DialogTitle className={titleClassName}>{project.title}</DialogTitle>
            <DialogClose className={closeButtonClassName}>
              <X size={18} />
              <span className="sr-only">Close</span>
            </DialogClose>
          </div>
          {projectBody}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerContent className="p-0">
        <div className="shrink-0 px-5 pb-4 pt-3">
          <DrawerTitle className={titleClassName}>{project.title}</DrawerTitle>
        </div>
        {projectBody}
      </DrawerContent>
    </Drawer>
  );
}
