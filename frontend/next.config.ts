import type { NextConfig } from "next";
const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";
const nextConfig: NextConfig = demoMode
  ? {
      output: "export",
      basePath: "/helpdesk",
      images: { unoptimized: true },
    }
  : {};
export default nextConfig;
