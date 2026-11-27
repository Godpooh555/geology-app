import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.wikimedia.org" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      // Special:FilePath is a stable, filename-based Commons URL that redirects to the real file.
      { protocol: "https", hostname: "commons.wikimedia.org", pathname: "/wiki/Special:FilePath/**" },
    ],
  },
};

export default nextConfig;
