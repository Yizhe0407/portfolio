"use client";

import Marquee from "react-fast-marquee";
import { useMediaQuery } from "@/hooks/use-media-query";
import { sora } from "@/lib/fonts";
import { IconType } from "react-icons";
import {
  SiDocker,
  SiDotnet,
  SiFastify,
  SiFigma,
  SiGrafana,
  SiJavascript,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiProxmox,
  SiPytorch,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
  SiVuedotjs,
} from "react-icons/si";

type TechItem = {
  label: string;
  Icon: IconType;
  color: string;
};

// 上排是寫程式用的技術，依語言、前端、後端、AI 排；下排依設計、資料庫、部署、維運排
const topRow: TechItem[] = [
  { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { label: "React", Icon: SiReact, color: "#61DAFB" },
  { label: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  { label: "Vue", Icon: SiVuedotjs, color: "#4FC08D" },
  { label: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { label: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { label: "Fastify", Icon: SiFastify, color: "#000000" },
  { label: "ASP.NET", Icon: SiDotnet, color: "#512BD4" },
  { label: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
];

const bottomRow: TechItem[] = [
  { label: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { label: "Redis", Icon: SiRedis, color: "#FF4438" },
  { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  { label: "Nginx", Icon: SiNginx, color: "#009639" },
  { label: "Ubuntu", Icon: SiUbuntu, color: "#E95420" },
  { label: "Proxmox", Icon: SiProxmox, color: "#E57000" },
  { label: "Grafana", Icon: SiGrafana, color: "#F46800" },
];


function MarqueeRow({
  items,
  direction,
  speed,
}: {
  items: TechItem[];
  direction: "left" | "right";
  speed: number;
}) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <Marquee
      direction={direction}
      speed={speed}
      gradient={false}
      autoFill
      play={!reduceMotion}
    >
      <div className="flex gap-8 pr-8">
        {items.map(({ label, Icon, color }) => (
          <div
            key={label}
            style={{ "--brand-color": color } as React.CSSProperties}
            className="group flex h-[108px] w-[108px] flex-col items-center justify-center gap-2 rounded-[28px] border-2 border-zinc-900 bg-white md:h-[140px] md:w-[140px] md:gap-4 lg:h-[160px] lg:w-[160px]"
          >
            <Icon
              className="text-[32px] text-zinc-900 transition-colors duration-1000 delay-700 group-hover:duration-300 group-hover:delay-0 group-hover:text-[var(--brand-color)] md:text-[44px] lg:text-[56px]"
            />
            <span
              className={`text-[13px] font-bold text-zinc-900 md:text-[16px] lg:text-[18px] ${sora.className}`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </Marquee>
  );
}

export default function HeroCarousel() {
  return (
    <div className="flex w-full flex-col gap-8">
      <MarqueeRow items={topRow} direction="left" speed={32} />
      <MarqueeRow items={bottomRow} direction="right" speed={34} />
    </div>
  );
}
