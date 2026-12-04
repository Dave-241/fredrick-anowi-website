/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // One address for Google: the old vercel.app address goes to his domain.
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "fredrick-anowi-website.vercel.app" }], destination: "https://www.anowifredrick.com/:path*", permanent: true }];
  },
  async headers() {
    return [
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] },
    ];
  },
};
export default nextConfig;
