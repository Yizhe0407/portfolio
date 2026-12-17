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
    // Encoding one AVIF takes 1-2s on the 1-CPU container, WebP only about 0.4s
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
