import PageDivider from "@/components/layout/PageDivider";
import SectionContainer from "@/components/layout/SectionContainer";
import { Skeleton } from "@/components/ui/skeleton";

const cardBase = "rounded-card border-2 border-zinc-200 bg-white p-4 sm:p-5";

function InfoCardSkeleton() {
  return (
    <section className={cardBase}>
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded-sm" />
        <Skeleton className="h-5 w-20" />
      </div>

      <div className="mt-3 space-y-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4 rounded-sm" />
          <Skeleton className="h-4 w-28" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4 rounded-sm" />
          <Skeleton className="h-4 w-36" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4 rounded-sm" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    </section>
  );
}

function SkillCardSkeleton() {
  return (
    <section className={`${cardBase} sm:col-span-2`}>
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded-sm" />
        <Skeleton className="h-5 w-16" />
      </div>

      <div className="mt-3 space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center sm:gap-x-4"
          >
            <Skeleton className="h-4 w-20" />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 4 }).map((_, chipIndex) => (
                <Skeleton
                  key={chipIndex}
                  className="h-7 w-16 rounded-full"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EducationCardSkeleton() {
  return (
    <section className={cardBase}>
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded-sm" />
        <Skeleton className="h-5 w-24" />
      </div>

      <div className="mt-3 space-y-4">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-[84%]" />
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceItemSkeleton() {
  return (
    <div className="relative space-y-2">
      <Skeleton className="absolute top-1 -left-9 h-4 w-4 rounded-[3px]" />
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

function ContestItemSkeleton() {
  return (
    <div className="space-y-2 rounded-card border-2 border-zinc-200 bg-white p-4">
      <Skeleton className="h-3 w-10" />
      <Skeleton className="h-7 w-20" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="min-h-screen">
      <main className="relative pt-28" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading about page</span>
        <PageDivider />

        <SectionContainer className="flex flex-col gap-6 sm:gap-8">
          <section className="space-y-5">
            <div className="space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-5 w-48" />
            </div>

            <div className="max-w-3xl space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[96%]" />
              <Skeleton className="h-4 w-[60%]" />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Skeleton className="h-10 w-40 rounded-box" />
              <Skeleton className="h-10 w-28 rounded-box" />
              <Skeleton className="h-10 w-36 rounded-box" />
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCardSkeleton />
            <EducationCardSkeleton />
            <SkillCardSkeleton />
          </div>

          <section>
            <Skeleton className="h-7 w-36" />
            <div className="mt-6 flex flex-col gap-8 pl-9">
              <ExperienceItemSkeleton />
              <ExperienceItemSkeleton />
            </div>
          </section>

          <section>
            <Skeleton className="h-7 w-52" />
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <ContestItemSkeleton key={index} />
              ))}
            </div>
          </section>
        </SectionContainer>
      </main>
    </div>
  );
}
