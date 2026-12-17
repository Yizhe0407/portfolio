import Image from "next/image";

import type { ProjectImage } from "@/data/projects";
import { cn } from "@/lib/utils";

type CardPreviewProps = {
  images: ProjectImage[];
  index: number;
  loadAll: boolean;
};

export default function CardPreview({ images, index, loadAll }: CardPreviewProps) {
  const [cover, ...rest] = images;

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-box border border-zinc-200 bg-zinc-100">
        {/* The cover stays visible so the card never flashes blank while other images load */}
        {[cover, ...(loadAll ? rest : [])].map((image, i) => (
          <Image
            key={image.src}
            src={image.src}
            alt={i === 0 ? image.alt : ""}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 500px, 100vw"
            className={cn("object-cover", i > 0 && i !== index && "opacity-0")}
          />
        ))}
      </div>
      {rest.length > 0 ? (
        <div aria-hidden="true" className="hidden gap-1 pointer-fine:flex">
          {images.map((image, i) => (
            <span
              key={image.src}
              className={cn("h-1.5 flex-1 rounded-full border-[1.5px] border-ink", i === index && "bg-red")}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
