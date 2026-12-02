/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // next/image serves AVIF/WebP to every browser that supports them
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
