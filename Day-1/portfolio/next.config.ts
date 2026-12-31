import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The only photo is an 18 KB AVIF, so serve it as is and keep the image
  // optimisation endpoint switched off.
  images: { unoptimized: true },
  // The site used to have separate pages. Keep their old links working.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/blogs", destination: "/", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
