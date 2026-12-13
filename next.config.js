/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const aliases = {
      'criminal-law': 'criminal-defence',
      'civil-law': 'civil',
      'family-law': 'family',
      'administrative-law': 'administrative',
      'commercial-contracts': 'contracts',
      'business-consulting': 'business',
    }
    return [
      ...Object.entries(aliases).flatMap(([oldSlug, newSlug]) =>
        ['', '/sq', '/en'].map((prefix) => ({
          source: prefix + '/services/' + oldSlug,
          destination: (prefix === '/sq' ? '' : '/en') + '/services/' + newSlug,
          permanent: false,
        })),
      ),
      { source: '/sq/:path*', destination: '/:path*', permanent: false },
    ]
  },
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
