import type { NextConfig } from 'next';
// The public page for kalNahi AI. It is a separate project from the app, so it can be hosted by itself.
const config: NextConfig = {
  // Keeps the build inside this folder, even if it is placed inside another project.
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};
export default config;
