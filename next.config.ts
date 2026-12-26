import type { NextConfig } from "next";

// The case study pages are gone, so old links to them go to the write-ups on GitHub
const moved = {
  "nfl-ep-model": "nfl-ep-model",
  "recruiting-model": "recruiting-class-analyzer",
  "roster-intelligence": "roster-intelligence-tool",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(moved).map(([page, repo]) => ({
      source: `/projects/${page}`,
      destination: `https://github.com/mcisnerosy/${repo}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
