import { resumeExperience } from "@/data/resume";

export default function NowStatus() {
  const current = resumeExperience[0];

  return (
    <p className="comic flex w-fit items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-3 text-[13px] font-semibold text-ink">
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-red motion-safe:animate-ping" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-red" />
      </span>
      現在：{current.shortOrg} {current.role}
      <span className="hidden font-normal text-zinc-500 sm:inline">{current.start} 起</span>
    </p>
  );
}
