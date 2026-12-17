import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import sharp from "sharp";

import { latestProjects } from "@/data/projects";
import { siteConfig } from "@/lib/site";

export const shareImageSize = { width: 1200, height: 630 };

const ink = "#2b2926";
const dash = "#a1a1aa";

function DashedSide({ side }: { side: "left" | "right" }) {
  return (
    <div
      style={{
        position: "absolute",
        top: -10,
        bottom: -10,
        [side]: 110,
        borderLeft: `4px dashed ${dash}`,
      }}
    />
  );
}

// LINE crops the image to its middle 630px square, so everything important stays inside it
export async function renderShareImage(visual: ReactNode, headline: string[]) {
  const boldFont = await readFile(join(process.cwd(), "src/assets/fonts/comic-relief-700.ttf"));

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        backgroundColor: "#ffffff",
        color: ink,
        fontFamily: "\"Comic Relief\", sans-serif",
        fontWeight: 700,
      }}
    >
      <DashedSide side="left" />
      <DashedSide side="right" />
      {visual}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontSize: headline.length > 1 ? 54 : 76,
          lineHeight: 1.25,
        }}
      >
        {headline.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [{ name: "Comic Relief", data: boldFont, weight: 700, style: "normal" }],
    }
  );
}

export async function talkingPortrait(speech: string) {
  const response = await fetch(siteConfig.avatar);
  if (!response.ok) throw new Error(`Avatar request failed: ${response.status} ${siteConfig.avatar}`);
  const avatar = Buffer.from(await response.arrayBuffer()).toString("base64");

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <img
        src={`data:image/png;base64,${avatar}`}
        alt=""
        width={290}
        height={290}
        style={{ border: `6px solid ${ink}`, borderRadius: 999, objectFit: "cover" }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          padding: "16px 28px",
          border: `5px solid ${ink}`,
          borderRadius: 30,
          fontSize: 38,
          lineHeight: 1.25,
        }}
      >
        {speech.split("\n").map((line) => (
          <span key={line}>{line}</span>
        ))}
        <div
          style={{
            position: "absolute",
            left: -19,
            top: "50%",
            marginTop: -16,
            width: 28,
            height: 28,
            borderLeft: `5px solid ${ink}`,
            borderBottom: `5px solid ${ink}`,
            backgroundColor: "#ffffff",
            transform: "rotate(45deg)",
          }}
        />
      </div>
    </div>
  );
}

// The image renderer cannot decode WebP
async function readCover(src: string) {
  const jpeg = await sharp(join(process.cwd(), "public", src)).resize({ width: 880 }).jpeg().toBuffer();
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}

const coverPositions = [
  { bottom: 0, left: 0, transform: "rotate(-3deg)" },
  { top: 0, right: 0, transform: "rotate(4deg)" },
];

export async function latestCovers() {
  const covers = await Promise.all(
    latestProjects.flatMap(({ imageSrc }) => (imageSrc ? [readCover(imageSrc)] : []))
  );

  return (
    <div style={{ position: "relative", display: "flex", width: 560, height: 370 }}>
      {covers
        .map((src, index) => (
          <img
            key={index}
            src={src}
            alt=""
            width={440}
            height={248}
            style={{
              position: "absolute",
              border: `6px solid ${ink}`,
              borderRadius: 26,
              objectFit: "cover",
              ...coverPositions[index],
            }}
          />
        ))
        .reverse()}
    </div>
  );
}
