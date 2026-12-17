"use client";

import Image from "next/image";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

import ImageLightbox from "@/components/project/ImageLightbox";
import { socialIconButtonVariants } from "@/components/ui/SocialIconButton";
import { getProjectImages } from "@/data/projects";
import type { Project } from "@/data/projects";
import { snapTrackClassName, useSnapTrack } from "@/hooks/use-snap-track";
import { cn } from "@/lib/utils";

const arrowClassName = cn(
  socialIconButtonVariants({ size: "sm" }),
  "absolute top-1/2 hidden -translate-y-1/2 opacity-0 transition group-hover/gallery:opacity-100 focus-visible:opacity-100 pointer-fine:flex"
);

export default function ProjectGallery({ project }: { project: Project }) {
  const images = getProjectImages(project);
  const [index, setIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const { ref, onScroll, go } = useSnapTrack(images.length, setIndex);

  if (images.length === 0) return null;

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = go(index + step);
    if (next === undefined) return;
    const slide = ref.current?.children[next] as HTMLElement | undefined;
    slide?.focus({ preventScroll: true });
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${project.title} screenshots`}
      className="group/gallery relative aspect-video w-full overflow-hidden rounded-card border border-zinc-200 bg-zinc-100"
    >
      <div
        ref={ref}
        onScroll={onScroll}
        onKeyDown={handleKeyDown}
        className={cn(snapTrackClassName, "h-full")}
      >
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setViewerOpen(true)}
            className="relative h-full w-full shrink-0 cursor-zoom-in snap-center outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-inset"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 720px, 100vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <span className="comic pointer-events-none absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-box bg-white text-zinc-600 transition group-hover/gallery:text-ink">
        <Expand size={15} />
      </span>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            className={cn(arrowClassName, "left-2")}
          >
            <ChevronLeft size={18} />
            <span className="sr-only">Previous image</span>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className={cn(arrowClassName, "right-2")}
          >
            <ChevronRight size={18} />
            <span className="sr-only">Next image</span>
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-zinc-900/40 px-1 backdrop-blur-sm">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={i === index}
                className="flex h-5 items-center px-[3px]"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-4 bg-white" : "w-1.5 bg-white/55"
                  )}
                />
              </button>
            ))}
          </div>
        </>
      ) : null}

      <ImageLightbox
        title={project.title}
        images={images}
        index={index}
        open={viewerOpen}
        onIndexChange={(next) => go(next, false)}
        onOpenChange={setViewerOpen}
      />
    </div>
  );
}
