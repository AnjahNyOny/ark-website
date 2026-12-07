import type { NextConfig } from "next";
import { config } from "dotenv";

// Partage le .env de la racine du monorepo
config({ path: "../../.env" });

const nextConfig: NextConfig = {
  transpilePackages: ["@ark/ui", "@ark/db"],
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/projects", destination: "/en/projects", permanent: false },
      { source: "/demos", destination: "/en/demos", permanent: false },
      { source: "/notes", destination: "/en/notes", permanent: false },
      { source: "/now", destination: "/en/now", permanent: false },
      { source: "/services", destination: "/en/services", permanent: false },
      { source: "/about", destination: "/en/about", permanent: false },
      { source: "/contact", destination: "/en/contact", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
