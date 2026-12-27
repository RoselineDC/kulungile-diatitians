import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
  return [
    { source: "/services/medical-aid", destination: "/services/fees#medical-aid", permanent: true },
    { source: "/services/business-sports", destination: "/services/fees#group-programmes", permanent: true },
    { source: "/services/programmes", destination: "/services#business-sports", permanent: true },
  ];
},
};

export default nextConfig;