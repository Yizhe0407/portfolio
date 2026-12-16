"use client";

import { useState } from "react";
import Marquee from "react-fast-marquee";
import TechFlipCard from "./TechFlipCard";
import { useMediaQuery } from "@/hooks/use-media-query";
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
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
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
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Marquee
      direction={direction}
      speed={speed}
      gradient={false}
      autoFill
      play={!reduceMotion && open === null}
    >
      <div className="flex gap-8 pr-8">
        {items.map((item) => (
          <TechFlipCard
            key={item.label}
            {...item}
            open={open === item.label}
            onToggle={() => setOpen((value) => (value === item.label ? null : item.label))}
          />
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
