import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async headers() {
    // HSTS on pages too (Netlify otherwise adds its own 1-year value to pages); matches netlify.toml.
    return [{ source: "/:path*", headers: [{ key: "Strict-Transport-Security", value: "max-age=63072000" }] }];
  },
  async redirects() {
    return [
      // Retired page from an earlier campaign.
      { source: "/silentstack", destination: "/services", permanent: true },
      { source: "/silentstack/:path*", destination: "/services", permanent: true },
      // Concept demos moved to static pages under /demos (Dec 2026 portfolio upgrade).
      ...["fade-and-co", "ember-kitchen", "maison-noir", "ironhill"].map((slug) => ({
        source: `/portfolio/${slug}`,
        destination: `/demos/${slug}/index.html`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
