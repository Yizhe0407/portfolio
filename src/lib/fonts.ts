import { Pacifico, Sora } from "next/font/google";
import localFont from "next/font/local";

// Comic Relief 不在 next/font/google 的字型度量表，用 Google 版會缺少 fallback 尺寸校正，所以自架
export const comicRelief = localFont({
  src: [
    { path: "../assets/fonts/comic-relief-400.woff2", weight: "400" },
    { path: "../assets/fonts/comic-relief-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-comic-relief",
});

// 只含網站用到的中文字，新增中文內容後要執行 pnpm subset-font，否則新字會缺字
export const openHuninn = localFont({
  src: "../assets/fonts/jf-openhuninn-2.1.subset.woff2",
  display: "swap",
  variable: "--font-open-huninn",
});

export const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  weight: ["700"],
});
