import Container from "@/components/layout/Container";
import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import ProjectCardSkeleton from "@/components/project/ProjectCardSkeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen">
      <main className="relative pt-28" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading page content</span>
        <PageDivider />

        <SectionContainer className="flex flex-col">
          <section className="relative z-10 flex flex-col gap-7 lg:flex-row-reverse lg:items-center lg:justify-between">
            <Skeleton className="h-33 w-33 shrink-0 rounded-full lg:mx-4 lg:mt-23 lg:h-52 lg:w-52" />

            <div className="flex w-full flex-col items-start gap-7">
              <Skeleton className="h-9 w-72 rounded-full" />

              <div className="w-full max-w-xl space-y-3">
                <Skeleton className="h-10 w-full max-w-[340px] sm:max-w-[420px]" />
                <Skeleton className="h-10 w-[72%] max-w-[360px]" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[84%]" />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-11 w-11 rounded-box" />
                ))}
              </div>
            </div>
          </section>
        </SectionContainer>

        <Container noPadding>
          <section className="flex flex-col gap-4 py-10 sm:gap-6">
            {[0, 1].map((row) => (
              <div
                key={row}
                className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6"
              >
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={`${row}-${index}`}
                    className="flex min-h-[108px] flex-col items-center justify-center gap-3 rounded-card border-2 border-zinc-200 bg-white p-4 md:min-h-[140px] lg:min-h-[160px]"
                  >
                    <Skeleton className="h-10 w-10 rounded-2xl md:h-12 md:w-12" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            ))}
          </section>
        </Container>

        <PageDivider />

        <SectionContainer>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            <Skeleton className="h-8 w-48 sm:h-9 sm:w-56" />
            <Skeleton className="h-9 w-40 rounded-box" />
          </div>

          <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-2">
            <ProjectCardSkeleton />
            <ProjectCardSkeleton />
          </div>
        </SectionContainer>
      </main>
    </div>
  );
}
