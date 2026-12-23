import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    // HSTS on pages too (Netlify otherwise adds its own 1-year value to pages); matches netlify.toml.
    return [{ source: "/:path*", headers: [{ key: "Strict-Transport-Security", value: "max-age=63072000" }, { key: "X-Frame-Options", value: "SAMEORIGIN" }, { key: "X-Content-Type-Options", value: "nosniff" }] }];
  },
  async redirects() {
    return [
      // Retired page from an earlier campaign.
      { source: "/silentstack", destination: "/services", permanent: true },
      { source: "/silentstack/:path*", destination: "/services", permanent: true },
      // December 2026: the site now serves contractors. Retired pages go to the closest page that answers the same need.
      { source: "/products", destination: "/custom-ai", permanent: true },
      { source: "/products/:slug", destination: "/custom-ai", permanent: true },
      { source: "/custom-ai/reduce-admin-work", destination: "/custom-ai", permanent: true },
      { source: "/custom-ai/industries/contractors", destination: "/hvac-automation", permanent: true },
      { source: "/custom-ai/capture-every-enquiry", destination: "/resources/stop-missing-customer-enquiries", permanent: true },
      { source: "/solutions", destination: "/services", permanent: true },
      { source: "/solutions/contractors", destination: "/hvac-automation", permanent: true },
      { source: "/solutions/:slug", destination: "/services", permanent: true },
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
