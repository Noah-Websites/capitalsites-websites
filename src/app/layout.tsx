import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import Analytics from "@/components/Analytics";
import AttributionCapture from "@/components/AttributionCapture";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { getOffer, priceFigure } from "@/data/offers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-poppins" });

const SITE_TITLE = "Websites for Contractors in Ottawa & London | CapitalSites";
/* The Fix price comes from offers.ts, like every price on the site (scripts/check-prices.mjs). */
const SITE_DESCRIPTION = `Websites and website fixes for contractors and small businesses in Ottawa and London, Ontario. Fix one problem for ${priceFigure(getOffer("fix"))} CAD and pay only after it works.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" }),
};

/* The one site-wide JSON-LD block. Organization facts only: no address, phone, ratings or prices. */
const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.capitalsites.ca/#organization",
      name: "CapitalSites",
      url: "https://www.capitalsites.ca/",
      logo: `${SITE_URL}/logo-full.png`,
      email: "capitalsitesottawa@gmail.com",
      description:
        "Website fixes and websites for contractors and small businesses in Ottawa and London, Ontario, and remotely across Canada.",
      areaServed: [
        { "@type": "City", name: "Ottawa", containedInPlace: { "@type": "AdministrativeArea", name: "Ontario" } },
        { "@type": "City", name: "London", containedInPlace: { "@type": "AdministrativeArea", name: "Ontario" } },
        { "@type": "Country", name: "Canada" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "capitalsitesottawa@gmail.com",
        areaServed: "CA",
        availableLanguage: "en",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.capitalsites.ca/#website",
      name: "CapitalSites",
      url: "https://www.capitalsites.ca/",
      inLanguage: "en-CA",
      publisher: { "@id": "https://www.capitalsites.ca/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
        <LayoutShell>{children}</LayoutShell>
        <Analytics />
        <AttributionCapture />
      </body>
    </html>
  );
}
