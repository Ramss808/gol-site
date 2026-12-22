import type { NextConfig } from "next";
import { lstatSync } from "node:fs";
import { dirname, join } from "node:path";
import { withPayload } from "@payloadcms/next/withPayload";

// CloudLinux links the app's dependencies to its external Node.js environment.
const modulesPath = join(process.cwd(), "node_modules");
const linkedModules = lstatSync(modulesPath, { throwIfNoEntry: false })?.isSymbolicLink();

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/api/media/file/**" },
    ],
  },
  turbopack: {
    root: linkedModules ? dirname(process.cwd()) : process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    // The shared host exposes more CPUs than the account can spawn workers for.
    cpus: 1,
    serverActions: {
      bodySizeLimit: "12MB",
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      ...["/admin/:path*", "/api/:path((?!media/file/).*)"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
    ];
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
