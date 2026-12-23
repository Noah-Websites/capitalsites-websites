import type { Metadata } from "next";

export const SITE_URL = "https://www.capitalsites.ca";
export const SITE_NAME = "CapitalSites";
export const SLOGAN = "Better systems. Better business.";
/** Shown when a page is shared. */
const SHARE_IMAGE = { url: "/share.jpg", width: 1200, height: 630, alt: "CapitalSites, AI automation for contractors. A bill and order whose totals match, and a service request with a red clip that asks: which address?" };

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
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
