"use client";

import "./globals.css";
import ErrorScreen from "./_components/ErrorScreen";
import { comicRelief, openHuninn } from "@/lib/fonts";
import { siteConfig } from "@/lib/site";

// Replaces the whole page when the root layout fails, so it needs its own html, styles and fonts
export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="zh-TW">
      <body className={`${comicRelief.variable} ${openHuninn.variable} antialiased`}>
        <title>{`500 | ${siteConfig.name}`}</title>
        <ErrorScreen {...props} />
      </body>
    </html>
  );
}
