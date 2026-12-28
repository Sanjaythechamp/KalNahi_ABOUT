import type { NextConfig } from 'next';
// The public page for kalNahi AI. It is a separate project from the app, so it can be hosted by itself.

// GitHub Pages serves plain files from a folder named after the repository. Its workflow sets PAGES_BASE_PATH,
// and the build then writes the page out as files (to the out folder) with every address starting at that folder.
const pages = process.env.PAGES_BASE_PATH;

const config: NextConfig = {
  // Keeps the build inside this folder, even if it is placed inside another project.
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE: pages ?? '' },
  ...(pages === undefined
    ? {
        // A file host sends its own headers, so these are for hosts that run Next.js.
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
      }
    : { output: 'export' as const, basePath: pages || undefined }),
};
export default config;
