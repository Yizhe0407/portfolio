import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen">
      <main className="relative pt-28" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading project page</span>
        <PageDivider />

        <SectionContainer className="flex flex-col gap-10 sm:gap-12">
          <section className="space-y-4 sm:space-y-5">
            <Skeleton className="h-10 w-36" />
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[92%]" />
              <Skeleton className="h-4 w-[76%]" />
            </div>
          </section>

          <div className="flex flex-wrap gap-2 pb-2">
            {["w-14", "w-20", "w-24", "w-[4.5rem]", "w-[5.5rem]"].map((width) => (
              <Skeleton key={width} className={`h-8 rounded-full ${width}`} />
            ))}
          </div>

          <div className="flex flex-col gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 pl-7 sm:flex-row sm:items-center sm:gap-7 sm:pl-0"
              >
                <Skeleton className="h-5 w-16 sm:w-[78px] sm:shrink-0" />
                <div className="flex flex-1 items-center gap-4 rounded-card border-2 border-zinc-200 bg-white p-3">
                  <Skeleton className="hidden aspect-video w-36 shrink-0 rounded-box sm:block" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-5 w-2/3 max-w-48" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[80%]" />
                    <Skeleton className="h-[22px] w-40 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </main>
    </div>
  );
}
