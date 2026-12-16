import type { ReactNode, Ref } from "react";
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

type ScrollAreaProps = {
  children: ReactNode;
  className?: string;
  viewportClassName?: string;
  scrollbarClassName?: string;
  viewportRef?: Ref<HTMLDivElement>;
};

// 捲軸疊在內容上，只在捲動時出現，不佔版面寬度
export function ScrollArea({
  children,
  className,
  viewportClassName,
  scrollbarClassName,
  viewportRef,
}: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root type="scroll" className={cn("relative overflow-hidden", className)}>
      <ScrollAreaPrimitive.Viewport ref={viewportRef} className={cn("w-full", viewportClassName)}>
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollAreaPrimitive.Scrollbar
        orientation="vertical"
        className={cn(
          "mr-1 flex w-2.5 touch-none p-0.5 select-none data-[state=hidden]:animate-out data-[state=hidden]:fade-out-0 data-[state=visible]:animate-in data-[state=visible]:fade-in-0",
          scrollbarClassName
        )}
      >
        <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-full bg-zinc-300" />
      </ScrollAreaPrimitive.Scrollbar>
    </ScrollAreaPrimitive.Root>
  );
}
