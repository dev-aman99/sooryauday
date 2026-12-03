/** @type {import('next').NextConfig} */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  // `npm run build:static` sets STATIC_EXPORT=1 to emit a static site into ./out.
  // Emit /about/index.html etc. so any static host serves clean URLs.
  ...(isStaticExport && { output: "export", trailingSlash: true }),
  experimental: {
    agentUpgrade: "security",
  },
  images: { unoptimized: true },
  allowedDevOrigins: [
    "localhost",
    "localhost:3000",
    "127.0.0.1",
    "127.0.0.1:3000",
    "217.21.94.89",
    "217.21.94.89:3000",
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
