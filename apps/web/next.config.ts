import type { NextConfig } from "next";
import { config } from "dotenv";

// Partage le .env de la racine du monorepo
config({ path: "../../.env" });

const nextConfig: NextConfig = {
  transpilePackages: ["@ark/ui", "@ark/db"],
  poweredByHeader: false,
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
