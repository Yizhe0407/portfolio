import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import SectionDivider from "@/components/layout/SectionDivider";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ProjectsSection from "./_components/ProjectsSection";
import type { Metadata } from "next";
import { connection } from "next/server";
import { buildBreadcrumbJsonLd } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

const description =
  "Browse selected projects by Liao Yizhe, featuring full-stack builds, UI experiments, and end-to-end product work.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: "/project",
  },
  openGraph: {
    title: `Projects | ${siteConfig.name}`,
    description,
    url: "/project",
  },
  twitter: {
    title: `Projects | ${siteConfig.name}`,
    description,
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd("Projects", "/project");

export default async function Project() {
  // Render per request so the first HTML already matches the ?tech= filter
  await connection();

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <main className="relative pt-28">
        <PageDivider />

        <SectionContainer className="flex flex-col gap-10 sm:gap-12">
          <AnimatedSection>
            <section className="space-y-4 sm:space-y-5">
              <h1 className="font-comic text-3xl font-bold text-ink sm:text-4xl">
                Projects
              </h1>
              <p className="text-sm leading-7 text-zinc-500 sm:text-base">
                Industry-academia collaborations, a graduation project, and side
                projects I&apos;ve built, newest first.
              </p>
            </section>
          </AnimatedSection>

          <SectionDivider />

          <ProjectsSection />
        </SectionContainer>
      </main>
    </div>
  );
}
