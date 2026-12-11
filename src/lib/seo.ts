import type { Metadata } from "next";

export const SITE_URL = "https://www.capitalsites.ca";
export const SITE_NAME = "CapitalSites";
export const SLOGAN = "Better systems. Better business.";
export const VALUE_PROPOSITION =
  "AI implementation, business automation and digital operations for small businesses: we help you manage customer enquiries, organize estimates, schedule appointments and connect your digital systems.";
/** Page descriptions: AI first, with its status up front. */
export const SITE_SUMMARY =
  "AI implementation, business automation and digital operations for small businesses in Canada. AI Assistant Setup, Online Booking and website services are available now.";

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
    },
    twitter: { card: "summary", title, description },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
