"use client";

import "./globals.css";
import ErrorScreen from "./_components/ErrorScreen";
import { comicRelief, openHuninn } from "@/lib/fonts";
import { siteConfig } from "@/lib/site";

// 根 layout 出錯時整頁換成這裡，所以要自己帶 html、樣式與字型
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
