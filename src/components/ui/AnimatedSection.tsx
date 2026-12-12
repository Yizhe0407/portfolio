import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function AnimatedSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-400 motion-safe:fill-mode-both",
        className
      )}
    >
      {children}
    </div>
  );
}
