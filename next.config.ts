import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/api/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "www[.]bdoikko[.]com" }],
      destination: "https://bdoikko.com/:path*",
      permanent: true,
    }];
  },
  experimental: {
    globalNotFound: true,
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
