"use client";

import Image from "next/image";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";

import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { socialIconButtonVariants } from "@/components/ui/SocialIconButton";
import type { ProjectImage } from "@/data/projects";
import { snapTrackClassName, useSnapTrack } from "@/hooks/use-snap-track";
import { cn } from "@/lib/utils";

const navButtonClassName = socialIconButtonVariants({ size: "sm" });

type ImageLightboxProps = {
  title: string;
  images: ProjectImage[];
  index: number;
  open: boolean;
  onIndexChange: (index: number) => void;
  onOpenChange: (open: boolean) => void;
};

export default function ImageLightbox({
  open,
  onOpenChange,
  ...props
}: ImageLightboxProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-zinc-950/85" />
        <LightboxContent {...props} />
      </DialogPortal>
    </Dialog>
  );
}

function LightboxContent({
  title,
  images,
  index,
  onIndexChange,
}: Omit<ImageLightboxProps, "open" | "onOpenChange">) {
  const [start] = useState(index);
  const { ref, onScroll, go } = useSnapTrack(images.length, onIndexChange, start);
  const image = images[index];
  const hasMany = images.length > 1;

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || !hasMany) return;
    event.preventDefault();
    go(index + step);
  };

  return (
    <DialogPrimitive.Content
      onKeyDown={handleKeyDown}
      className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 motion-safe:data-[state=closed]:zoom-out-95 motion-safe:data-[state=open]:zoom-in-95 fixed top-1/2 left-1/2 z-50 flex w-[min(calc(100vw-2rem),calc((100dvh-11rem)*16/9))] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 outline-none duration-200"
    >
      <DialogTitle className="sr-only">{title}</DialogTitle>

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-200">
          {index + 1} / {images.length}
        </span>
        <DialogClose className={navButtonClassName}>
          <X size={18} />
          <span className="sr-only">Close</span>
        </DialogClose>
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-card border border-zinc-200 bg-white">
        <div
          ref={ref}
          onScroll={onScroll}
          className={cn(snapTrackClassName, "h-full")}
        >
          {images.map((item) => (
            <div key={item.src} className="relative h-full w-full shrink-0 snap-center">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 640px) 90vw, 100vw"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {hasMany ? (
          <button
            type="button"
            onClick={() => go(index - 1)}
            className={navButtonClassName}
          >
            <ChevronLeft size={18} />
            <span className="sr-only">Previous image</span>
          </button>
        ) : null}
        <DialogDescription className="min-w-0 flex-1 text-center text-sm leading-6 text-zinc-200">
          {image.alt}
        </DialogDescription>
        {hasMany ? (
          <button
            type="button"
            onClick={() => go(index + 1)}
            className={navButtonClassName}
          >
            <ChevronRight size={18} />
            <span className="sr-only">Next image</span>
          </button>
        ) : null}
      </div>
    </DialogPrimitive.Content>
  );
}
