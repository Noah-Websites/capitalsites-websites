import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import Analytics from "@/components/Analytics";
import AttributionCapture from "@/components/AttributionCapture";
import { pageMeta, SITE_URL } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-poppins" });

const SITE_TITLE = "Custom AI and Automation for Business | CapitalSites";
const SITE_DESCRIPTION =
  "Custom AI, workflow automation and software integration for Canadian businesses. We take on the repetitive work, and a person approves what matters.";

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
        "Canadian AI technology and automation company: custom AI, workflow automation, software integration and web services for businesses in Ottawa, London, Ontario and remotely across Canada.",
      slogan: "Better systems. Better business.",
      knowsAbout: ["Custom AI agents", "Business workflow automation", "Software integration", "AI applications", "Website development"],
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
