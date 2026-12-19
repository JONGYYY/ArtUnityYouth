/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ['@heroicons/react'],
  env: {
    // Feeds the homepage "Updated" date, so every deploy counts as a site update.
    SITE_BUILT_AT: new Date().toISOString(),
  },
  async redirects() {
    return [
      { source: '/events/winter-card-making', destination: '/events/raphael-house-card-making', permanent: true },
      { source: '/events/ronald-mcdonald-card-dropoff', destination: '/events/ronald-mcdonald-card-delivery', permanent: true },
      { source: '/events/senior-card-making', destination: '/events/traville-card-making', permanent: true },
    ];
  },
  images: {
    // Vercel's image optimization quota is exhausted; files in /public are pre-sized instead.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'whqkkmxbmcwevbuffnps.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig; 