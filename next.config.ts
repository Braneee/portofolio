import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    distDir: isDev ? ".next-dev" : ".next",
    ...(process.env.STATIC_EXPORT === "true" ? { output: "export" } : {}),
    images: {
      unoptimized: true,
    },
    experimental: {
      optimizePackageImports: ["@phosphor-icons/react", "react-icons"],
    },
    reactStrictMode: true,
  };
}
