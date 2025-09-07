/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
  },
  env: {
    NEXT_PUBLIC_APP_NAME: 'SoundScribe Health',
    NEXT_PUBLIC_APP_DESCRIPTION: 'Your AI Health Companion: Understand, Remember, Act.',
  },
  // Base Mini App specific configurations
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'ALLOWALL',
          },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://*.farcaster.xyz https://*.base.org;",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
