import { talkingPortrait, renderShareImage, shareImageSize } from "@/app/_components/opengraph-image-layout";

export const size = shareImageSize;
export const contentType = "image/png";

export default async function AboutImage() {
  return renderShareImage(await talkingPortrait("Nice to\nmeet you!"), ["About me"]);
}
