import type { NextConfig } from "next";

// Должен совпадать с siteUrl в lib/site-config.ts.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fav-group.ru").replace(/\/+$/, "");

const staticAssetCache = "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  devIndicators: { position: "bottom-right" },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    // Исходники не шире 1600 px: варианты 2048/3840 дали бы те же пиксели
    // под другими URL и размывали кэш браузера и CDN.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    // CSS приходит вместе с HTML: нет отдельного блокирующего запроса,
    // быстрее первая отрисовка (FCP/LCP) у новых посетителей лендинга.
    inlineCss: true,
  },
  // Склейка зеркал: www.домен ↔ домен. Главным считается адрес из NEXT_PUBLIC_SITE_URL.
  async redirects() {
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
