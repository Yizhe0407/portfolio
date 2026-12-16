import Link from "next/link";
import type { Metadata } from "next";

import Terminal from "./_components/Terminal";
import { outlineButtonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 pt-32 pb-16">
      <div className="flex w-full max-w-xl items-end justify-between gap-4">
        <div>
          <h1 className="font-comic text-6xl font-bold leading-none text-ink md:text-7xl">
            404<span className="text-red">!</span>
          </h1>
          <p className="mt-2 text-zinc-500">Sorry, this page doesn&apos;t exist.</p>
        </div>
        <Link href="/" className={outlineButtonVariants({ className: "shrink-0" })}>
          Back to Home
        </Link>
      </div>
      <Terminal code="404" />
    </main>
  );
}
