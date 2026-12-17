import { latestCovers, renderShareImage, shareImageSize } from "@/app/_components/opengraph-image-layout";

export const size = shareImageSize;
export const contentType = "image/png";

export default async function ProjectsImage() {
  return renderShareImage(await latestCovers(), ["Projects"]);
}
