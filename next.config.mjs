/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    scrollRestoration: false,
  },
  // Silenciar warning de webpack en Turbopack
  turbopack: {},
  // Webpack configuration for canvas (server-side only)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Don't bundle server-only packages on client side
      config.resolve.alias = {
        ...config.resolve.alias,
        canvas: false,
        'pdf.js-extract': false,
        mindee: false,
      };
    }
    return config;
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
