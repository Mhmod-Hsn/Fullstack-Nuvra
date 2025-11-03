import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => {
    return [
      {
        source: "/:locale/",
        destination: "/:locale/home/",
        permanent: true,
      },
    ];
  }
};

export default nextConfig;
