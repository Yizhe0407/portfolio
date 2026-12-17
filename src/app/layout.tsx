import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { comicRelief, openHuninn } from "@/lib/fonts";
import Navbar from "@/components/layout/Navbar";
import DashedFrame from "@/components/layout/DashedFrame";
import { zeroRightClassName } from "react-remove-scroll-bar/constants";
import Footer from "@/components/layout/Footer";
import { outlineButtonVariants } from "@/components/ui/button";
import { buildShareMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

// Footer and Drawer use env(safe-area-inset-bottom), which is only set with viewport-fit=cover
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  ...buildShareMetadata(siteConfig.title, siteConfig.description, "/"),
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.url,
    },
  ],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <Script
        defer
        src="https://umami.yizhe.dev/script.js"
        data-website-id="f87d10ef-0c48-4adb-ba3c-7f9e432933ef"
        strategy="afterInteractive"
      />
      <body
        className={`${comicRelief.variable} ${openHuninn.variable} antialiased`}
      >
        <a
          href="#content"
          className={cn(outlineButtonVariants(), "fixed top-3 left-3 z-60 not-focus:sr-only")}
        >
          Skip to content
        </a>
        <div className="relative min-h-screen">
          <DashedFrame />
          {/* Dialog scroll lock only pads the body for the scrollbar; the fixed Navbar needs this class to stay put */}
          <div className={`fixed inset-x-0 top-8 z-50 ${zeroRightClassName}`}>
            <Navbar />
          </div>
          <div id="content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
