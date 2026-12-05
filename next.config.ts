import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/api/media/file/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "12MB",
    },
  },
  async redirects() {
    return [
      {
        source: "/categories/materials",
        destination: "/materials",
        permanent: false,
      },
      {
        source: "/categories/coating",
        destination: "/services",
        permanent: false,
      },
    ];
  },
};

export default withPayload(nextConfig);