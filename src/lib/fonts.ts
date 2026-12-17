import localFont from "next/font/local";

// Self-hosted because next/font/google has no metrics for Comic Relief, so its fallback would not be size-adjusted
export const comicRelief = localFont({
  src: [
    { path: "../assets/fonts/comic-relief-400.woff2", weight: "400" },
    { path: "../assets/fonts/comic-relief-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-comic-relief",
});

// Contains only the Chinese glyphs used on the site; run pnpm subset-font after adding Chinese content or new glyphs will be missing
export const openHuninn = localFont({
  src: "../assets/fonts/jf-openhuninn-2.1.subset.woff2",
  display: "swap",
  variable: "--font-open-huninn",
});
