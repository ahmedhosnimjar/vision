/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  // If you also want to skip TypeScript errors during final assembly:
  typescript: {
    ignoreBuildErrors: true,
  }
};

module.exports = nextConfig;
