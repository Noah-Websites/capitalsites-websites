import type { Metadata } from "next";

export const SITE_URL = "https://www.capitalsites.ca";
export const SITE_NAME = "CapitalSites";
export const SLOGAN = "Better systems. Better business.";
export const VALUE_PROPOSITION =
  "AI implementation, business automation and digital operations for small businesses: we help you manage customer enquiries, organize estimates, schedule appointments and connect your digital systems.";
/** Page descriptions: AI first, and only what is open today. */
export const SITE_SUMMARY =
  "Custom AI, business automation and websites for small businesses in Canada. Custom AI is open for consultations, and website services are available now.";

/** Shown when a page is shared. The logo, because it's the only brand image that fits every page. */
const SHARE_IMAGE = { url: "/logo-full.png", width: 424, height: 411, alt: "CapitalSites" };

/** Per-page metadata: title, description, canonical URL, Open Graph and Twitter tags. */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_CA",
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary", title, description, images: [SHARE_IMAGE.url] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
