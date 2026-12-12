import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "standalone",
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons"],
    agentUpgrade: "security",
  },
  images: {
    // AVIF 在 1 顆 CPU 的容器上即時壓一張要 1～2 秒，WebP 只要約 0.4 秒
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "portfolio-img.yizhe.dev",
      },
    ],
  },
};

export default nextConfig;
