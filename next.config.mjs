
/** @type {import('next').NextConfig} */

const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  // Static export only when explicitly requested.
  // Hostinger Next.js Node.js deployment uses standalone mode.
  ...(isStaticExport
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {
        output: "standalone",
      }),

  // Security configuration
  experimental: {
    agentUpgrade: "security",
  },

  // Image configuration
  images: {
    unoptimized: true,
  },

  // Development origins
  allowedDevOrigins: [
    "localhost",
    "localhost:3000",
    "127.0.0.1",
    "127.0.0.1:3000",
    "217.21.94.89",
    "217.21.94.89:3000",
  ],
};

export default nextConfig;
