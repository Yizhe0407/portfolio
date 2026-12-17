"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Marquee from "react-fast-marquee";
import TechFlipCard from "./TechFlipCard";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useProjectDialog } from "@/hooks/use-project-dialog";
import type { Project } from "@/data/projects";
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

const ProjectDialog = dynamic(() => import("@/components/project/ProjectDialog"), { ssr: false });

type TechItem = {
  label: string;
  Icon: IconType;
  color: string;
};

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

type MarqueeRowProps = {
  items: TechItem[];
  direction: "left" | "right";
  speed: number;
  openLabel: string | null;
  onOpenChange: (label: string | null) => void;
  onOpenProject: (project: Project) => void;
};

function MarqueeRow({ items, direction, speed, openLabel, onOpenChange, onOpenProject }: MarqueeRowProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hasOpenCard = items.some((item) => item.label === openLabel);

  return (
    <Marquee
      direction={direction}
      speed={speed}
      gradient={false}
      autoFill
      play={!reduceMotion && !hasOpenCard}
    >
      <div className="flex gap-8 pr-8">
        {items.map((item) => (
          <TechFlipCard
            key={item.label}
            {...item}
            open={item.label === openLabel}
            onOpen={() => onOpenChange(item.label)}
            onClose={() => onOpenChange(null)}
            onOpenProject={onOpenProject}
          />
        ))}
      </div>
    </Marquee>
  );
}

export default function HeroCarousel() {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const { activeProject, open: dialogOpen, openProject, closeProject } = useProjectDialog();

  useEffect(() => {
    if (!openLabel || dialogOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const card = event.target instanceof Element && event.target.closest("[data-tech-card]");
      if (!card) setOpenLabel(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openLabel, dialogOpen]);

  const row = {
    openLabel,
    onOpenChange: setOpenLabel,
    onOpenProject: openProject,
  };

  return (
    <div className="flex w-full flex-col gap-8">
      <MarqueeRow items={topRow} direction="left" speed={32} {...row} />
      <MarqueeRow items={bottomRow} direction="right" speed={34} {...row} />
      <ProjectDialog open={dialogOpen} project={activeProject} onClose={closeProject} />
    </div>
  );
}
