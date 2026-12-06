/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development';

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com",
  "font-src 'self' data:",
  "frame-src https://calendly.com https://*.calendly.com",
  "connect-src 'self' https://calendly.com https://*.calendly.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/:path*.(png|jpg|jpeg|svg|webp|avif|ico|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'babil-inc.com' }],
        destination: 'https://www.babil-inc.com/:path*',
        permanent: true,
      },
      { source: '/about', destination: '/', permanent: true },
      { source: '/fr/about', destination: '/fr', permanent: true },
      { source: '/services/web-design', destination: '/services/websites', permanent: true },
      { source: '/fr/services/web-design', destination: '/fr/services/websites', permanent: true },
      { source: '/services/b2b', destination: '/services', permanent: true },
      { source: '/fr/services/b2b', destination: '/fr/services', permanent: true },
      { source: '/services/smart-security', destination: '/services', permanent: true },
      { source: '/fr/services/smart-security', destination: '/fr/services', permanent: true },
      { source: '/services/data-analytics', destination: '/services/business-systems', permanent: true },
      { source: '/fr/services/data-analytics', destination: '/fr/services/business-systems', permanent: true },
      { source: '/services/support', destination: '/services', permanent: true },
      { source: '/fr/services/support', destination: '/fr/services', permanent: true },
    ];
  },
};

export default nextConfig;
