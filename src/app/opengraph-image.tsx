import { talkingPortrait, renderShareImage, shareImageSize } from "@/app/_components/opengraph-image-layout";
import { siteConfig } from "@/lib/site";

export const size = shareImageSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderShareImage(await talkingPortrait("Hi there!"), siteConfig.headline);
}
