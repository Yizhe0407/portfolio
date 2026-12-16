import { cva } from "class-variance-authority";

export const socialIconButtonVariants = cva(
  "comic comic-lift flex items-center justify-center rounded-box bg-white text-zinc-600 hover:text-ink",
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
