/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Ensure ads.txt is properly served from public directory
  experimental: {
    scrollRestoration: false,
  },
}

export default nextConfig
