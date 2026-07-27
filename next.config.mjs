import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All photos are downloaded to /public/img (local assets) — no remotePatterns needed.
    formats: ['image/avif', 'image/webp'],
  },
  webpack: (config, { dev }) => {
    // The /admin panel rewrites content/*.json + messages/*.json in one burst; on
    // Windows those watch events race webpack's on-disk cache and corrupt it
    // ("Cannot find module './NNN.js'"). Keep dev builds in memory only.
    if (dev) config.cache = { type: 'memory' };
    return config;
  },
};

export default withNextIntl(nextConfig);
