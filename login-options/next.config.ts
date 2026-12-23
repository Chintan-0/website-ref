import type { NextConfig } from "next";

// Pages are still built ahead of time; API routes under src/app/api run on the server.
const nextConfig: NextConfig = {
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
