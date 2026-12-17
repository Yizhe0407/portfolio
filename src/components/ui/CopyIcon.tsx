import type { ReactNode } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const layerClassName =
  "col-start-1 row-start-1 transition duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none";
const hiddenClassName = "scale-50 opacity-0";

type CopyIconProps = {
  copied: boolean;
  size: number;
  strokeWidth?: number;
  children: ReactNode;
};

export default function CopyIcon({ copied, size, strokeWidth, children }: CopyIconProps) {
  return (
    <span aria-hidden="true" className="grid">
      <span className={cn(layerClassName, copied && hiddenClassName)}>{children}</span>
      <span className={cn(layerClassName, !copied && hiddenClassName)}>
        <Check size={size} strokeWidth={strokeWidth} />
      </span>
    </span>
  );
}
