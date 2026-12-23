import Link from "next/link";
import Image from "next/image";
import { CURRENCY_NOTE, TERMS_NOTE } from "@/data/offers";
import { assessmentPage, calculatorPages, contractorGuides, customAiHub, faqPage, howWeWork, hvacPage, resourcesHub, servicePages, softwarePage, webHub } from "@/data/pages";
import { SLOGAN } from "@/lib/seo";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const toLink = (p: { path: string; name: string }) => ({ href: p.path, label: p.name });

const cols = [
  { title: "For contractors", links: [hvacPage, customAiHub, howWeWork, softwarePage, faqPage].map(toLink) },
  {
    title: "Guides",
    links: [
      ...Object.values(contractorGuides).map(toLink),
      ...Object.values(calculatorPages).map(toLink),
      toLink(assessmentPage),
      { ...toLink(resourcesHub), label: "All guides" },
    ],
  },
  {
    title: "Website services",
    links: [
      { ...toLink(webHub), label: "Overview" },
      ...Object.values(servicePages).map(toLink),
      { href: "/pricing", label: "Website pricing" },
      { href: "/portfolio", label: "Concept websites" },
      { href: "/demo", label: "Operations demo" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "mailto:capitalsitesottawa@gmail.com", label: "Email" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-snow text-ink-2 text-[14px] leading-[1.5]">
      {/* Netlify's Free plan requires its "Powered by Netlify" badge (fixed, bottom right, 64 px tall; it cannot be
          hidden on this plan). pb-28 lets the last footer line scroll clear of it instead of ending underneath it. */}
      <div className="wrap pt-12 pb-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1fr_1.35fr_1fr_0.7fr] gap-x-8 gap-y-10 pb-10 border-b border-line">
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="font-semibold text-[15px] text-ink mb-2">{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-block py-1 hover:underline hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
                {c.title === "Company" && (
                  <li>
                    <CookieSettingsButton />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-col sm:flex-row gap-x-10 gap-y-6 sm:items-center">
          <Link href="/" className="inline-block flex-none" aria-label="CapitalSites home">
            <Image src="/logo-full.png" alt="CapitalSites" width={424} height={411} className="h-24 w-auto" />
          </Link>
          <div className="space-y-1">
            <p className="text-[17px] font-semibold text-ink">{SLOGAN}</p>
            <p>© {new Date().getFullYear()} CapitalSites. AI automation for contractors, from Canada.</p>
            <p>capitalsitesottawa@gmail.com</p>
            <p className="max-w-[640px]">
              Product names mentioned on this site belong to their owners. We aren&apos;t affiliated with them. {CURRENCY_NOTE} {TERMS_NOTE}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
