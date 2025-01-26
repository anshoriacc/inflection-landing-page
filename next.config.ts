import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [
    {
      source: "/",
      destination: "/courses",
      permanent: true,
    },
  ],
};

export default nextConfig;
