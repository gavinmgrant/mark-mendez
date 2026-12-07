import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["@workspace/ui"],
  experimental: {
    ppr: true,
    // inlineCss: true,
  },
  logging: {
    fetches: {},
  },
  images: {
    // Resize via Sanity's image CDN instead of Vercel's optimizer, so images
    // aren't transformed twice and don't count as Vercel Image Transformations.
    loader: "custom",
    loaderFile: "./src/lib/sanity/image-loader.ts",
  },
  async redirects() {
    return [
      {
        source: "/newsletter",
        destination: "https://mark-mendez.myflodesk.com/ax2tixh14p",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
