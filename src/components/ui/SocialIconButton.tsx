import { cva } from "class-variance-authority";

export const socialIconButtonVariants = cva(
  "flex items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition hover:-translate-y-0.5 hover:text-zinc-900",
  {
    variants: {
      size: {
        default: "h-11 w-11",
        sm: "h-10 w-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);
