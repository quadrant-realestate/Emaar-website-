/** @type {import('next').NextConfig} */
const nextConfig = { async redirects() { return [{ source: '/sources', destination: '/', permanent: true }]; }, images: { formats: ['image/webp'], qualities: [75, 92], minimumCacheTTL: 31536000 } };
export default nextConfig;
