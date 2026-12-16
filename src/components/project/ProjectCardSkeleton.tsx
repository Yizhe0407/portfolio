import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectCardSkeleton() {
  return (
    <article className="flex flex-col gap-3 rounded-card border-2 border-zinc-200 bg-white p-3.5">
      <Skeleton className="aspect-video w-full rounded-box" />
      <div className="flex flex-col gap-3 px-0.5">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-5 w-2/3 max-w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[80%]" />
        </div>
        <div className="flex gap-1.5">
          <Skeleton className="h-[22px] w-14 rounded-full" />
          <Skeleton className="h-[22px] w-16 rounded-full" />
          <Skeleton className="h-[22px] w-12 rounded-full" />
        </div>
      </div>
    </article>
  );
}
