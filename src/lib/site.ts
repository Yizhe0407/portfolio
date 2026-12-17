const fallbackUrl = "https://yizhe.dev";

export const siteConfig = {
  name: "Yizhe",
  title: "Yizhe | Portfolio",
  headline: ["Hey, I'm Liao Yizhe", "Full-Stack Developer"],
  description:
    "Full-stack developer building end-to-end products and bringing speech AI and LLM applications into real-world use.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl,
  ogImage: "/opengraph-image",
  avatar: "https://portfolio-img.yizhe.dev/avatar.png",
  locale: "zh_TW",
  keywords: [
    "Yizhe",
    "Yizhe Liao",
    "Full-stack Developer",
    "Web Developer",
    "Next.js",
    "React",
    "LLM",
    "Speech AI",
    "TypeScript",
    "Portfolio",
  ],
};
