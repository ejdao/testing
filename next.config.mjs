/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Force cache invalidation - v3 compatible calendar
  reactStrictMode: true,
}

export default nextConfig
