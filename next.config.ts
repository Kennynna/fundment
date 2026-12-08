import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "\n⚠ NEXT_PUBLIC_SITE_URL не задан: canonical, sitemap и Open Graph будут указывать на localhost.\n",
  );
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

const staticAssetCache = "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  devIndicators: { position: "bottom-right" },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
  },
  // Склейка зеркал: www.домен ↔ домен. Главным считается адрес из NEXT_PUBLIC_SITE_URL.
  async redirects() {
    if (!siteUrl) return [];
    const { host } = new URL(siteUrl);
    const mirror = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: mirror.replaceAll(".", "\\.") }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: staticAssetCache }] },
      { source: "/icons/:path*", headers: [{ key: "Cache-Control", value: staticAssetCache }] },
      { source: "/logo.png", headers: [{ key: "Cache-Control", value: staticAssetCache }] },
    ];
  },
};

export default nextConfig;
