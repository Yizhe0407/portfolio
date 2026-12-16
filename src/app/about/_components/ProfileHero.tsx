import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { outlineButtonVariants } from "@/components/ui/button";
import ViewCVButton from "@/components/resume/ViewCVButton";
import { resumeProfile } from "@/data/resume";

export default function ProfileHero() {
  return (
    <section className="space-y-5">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          {resumeProfile.name}
        </p>
        <h1 className="font-comic text-3xl font-bold text-ink sm:text-4xl">
          About
        </h1>
        <p className="text-sm font-semibold text-zinc-700 sm:text-base">
          {resumeProfile.title}
        </p>
      </div>

      <p className="max-w-3xl text-sm leading-7 text-zinc-500 sm:text-base">
        {resumeProfile.summary}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <ViewCVButton />
        <a
          href={`mailto:${resumeProfile.email}`}
          className={outlineButtonVariants()}
        >
          Contact
          <Mail size={16} />
        </a>
        <Link href="/project" className={outlineButtonVariants()}>
          View Projects
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
