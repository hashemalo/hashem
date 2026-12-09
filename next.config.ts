import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone ENGL393 ePortfolio: static pages in public/engl393/
  async rewrites() {
    return [
      { source: "/engl393", destination: "/engl393/index.html" },
      { source: "/engl393/artifacts", destination: "/engl393/artifacts/index.html" },
      { source: "/engl393/essay", destination: "/engl393/essay/index.html" },
    ];
  },
};

export default nextConfig;
