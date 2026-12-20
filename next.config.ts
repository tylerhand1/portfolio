import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false,
  },
};

export default nextConfig;
