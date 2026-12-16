"use client";

import { useEffect } from "react";

import Terminal from "./Terminal";
import { outlineButtonVariants } from "@/components/ui/button";

type ErrorScreenProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorScreen({ error, retry }: ErrorScreenProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 pt-32 pb-16">
      <div className="flex w-full max-w-xl items-end justify-between gap-4">
        <div>
          <h1 className="font-comic text-6xl font-bold leading-none text-ink md:text-7xl">
            500<span className="text-red">!</span>
          </h1>
          <p className="mt-2 text-zinc-500">Something went wrong on my side.</p>
        </div>
        <button type="button" onClick={retry} className={outlineButtonVariants({ className: "shrink-0" })}>
          Try Again
        </button>
      </div>
      <Terminal code="500" retry={retry} />
    </main>
  );
}
