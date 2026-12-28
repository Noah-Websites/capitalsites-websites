import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    // HSTS on pages too (Netlify otherwise adds its own 1-year value to pages); matches netlify.toml.
    return [{ source: "/:path*", headers: [{ key: "Strict-Transport-Security", value: "max-age=63072000" }, { key: "X-Frame-Options", value: "SAMEORIGIN" }, { key: "X-Content-Type-Options", value: "nosniff" }] }];
  },
  async redirects() {
    // Every address the site has had, each sent straight to the page that answers the same need today. Campaign tags are kept.
    const to = (destination: string, sources: string[]) => sources.map((source) => ({ source, destination, permanent: true }));
    return [
      ...to("/services", ["/custom-ai", "/hvac-automation", "/products", "/products/:slug", "/solutions/contractors", "/custom-ai/reduce-admin-work", "/custom-ai/industries/contractors"]),
      ...to("/how-it-works", ["/custom-ai/how-we-work"]),
      ...to("/how-it-works#questions", ["/faq", "/custom-ai/connect-your-software"]),
      ...to("/contact", ["/assessment"]),
      ...to("/", ["/demo"]),
      ...to("/resources/hvac-office-work-to-automate", ["/resources"]),
      ...to("/resources/stop-missing-customer-enquiries", ["/custom-ai/capture-every-enquiry"]),
      ...to("/websites", [
        "/services/website-repair", "/services/small-business-websites", "/services/online-booking", "/pricing", "/audit",
        "/portfolio", "/portfolio/:slug", "/demos/:path*", "/silentstack", "/silentstack/:path*", "/solutions", "/solutions/:slug",
        "/resources/contact-form-not-sending-email", "/resources/online-booking-with-google-calendar", "/resources/small-business-website-checklist",
      ]),
    ];
  },
};

export default nextConfig;
