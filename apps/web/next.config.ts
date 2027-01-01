import type { NextConfig } from "next";
import { serverEnv } from "./src/lib/env";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${serverEnv.apiOrigin}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
