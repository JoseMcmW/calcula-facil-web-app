/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Ensure ads.txt is properly served from public directory
  experimental: {
    scrollRestoration: false,
  },
  // 301 redirects for URL canonicalization (SEO)
  async redirects() {
    return [
      // Redirect www to non-www
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.calculadorafacilonline.com",
          },
        ],
        destination: "https://calculadorafacilonline.com/:path*",
        permanent: true,
      },
      // Remove trailing slashes from locale paths
      {
        source: "/:locale(es|en|pt|fr|it)/",
        destination: "/:locale",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
