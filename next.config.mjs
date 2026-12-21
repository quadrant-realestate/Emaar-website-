/** @type {import('next').NextConfig} */
const nextConfig = { async redirects() { return [
    { source: '/sources', destination: '/', permanent: true },
    { source: '/launch-date-and-news', destination: '/', permanent: true },
    { source: '/dubai-mansion-prices', destination: '/price-and-payment-plan', permanent: true },
    { source: '/emaar-hills-vs-dubai-hills-estate', destination: '/location-and-masterplan', permanent: true },
  ]; }, async headers() {
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];
    return [{ source: '/hero/:path*', headers: cache }, { source: '/assets/:path*', headers: cache }];
  },
  images: { formats: ['image/webp'], qualities: [75, 92], minimumCacheTTL: 31536000 } };
export default nextConfig;
