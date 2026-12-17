import type { HTMLMotionProps } from "framer-motion";

export const filterItemMotion = {
  layout: "position",
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2, layout: { type: "spring", stiffness: 380, damping: 36 } },
} satisfies HTMLMotionProps<"div"> & HTMLMotionProps<"li">;
