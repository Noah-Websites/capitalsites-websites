import Link from "next/link";
import Image from "next/image";
import { CURRENCY_NOTE, TERMS_NOTE } from "@/data/offers";
import { assessmentPage, calculatorPages, resourcesHub, servicePages, solutionPages } from "@/data/pages";
import { SLOGAN } from "@/lib/seo";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const toLink = (p: { path: string; name: string }) => ({ href: p.path, label: p.name });

const cols = [
  {
    title: "Services",
    links: [
      ...Object.values(servicePages).map(toLink),
      { href: "/services#operations", label: "Digital Operations" },
      { href: "/services#care", label: "Digital Care" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  { title: "Solutions", links: Object.values(solutionPages).map(toLink) },
  {
    title: "Free tools",
    links: [toLink(assessmentPage), ...Object.values(calculatorPages).map(toLink), { ...toLink(resourcesHub), label: "All guides" }],
  },
  {
    title: "Studio",
    links: [
      { href: "/about", label: "About" },
      { href: "/demo", label: "Demo" },
      { href: "/portfolio", label: "Concept websites" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "mailto:capitalsitesottawa@gmail.com", label: "Email" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-snow text-ink-2 text-[12px] leading-[1.6]">
      {/* Netlify's Free plan requires its "Powered by Netlify" badge (fixed, bottom right, 64 px tall; it cannot be
          hidden on this plan). pb-28 lets the last footer line scroll clear of it instead of ending underneath it. */}
      <div className="max-w-[1024px] mx-auto px-5 pt-6 pb-28">
        <p className="pb-4 border-b border-line">
          {CURRENCY_NOTE} {TERMS_NOTE}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1.1fr_1.3fr_0.9fr_0.7fr] gap-x-6 gap-y-8 py-6 border-b border-line">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="inline-block" aria-label="CapitalSites home">
              <Image src="/logo-full.png" alt="CapitalSites" width={424} height={411} className="h-24 w-auto" />
            </Link>
            <p className="mt-3 text-[13px] font-semibold text-ink">{SLOGAN}</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="font-semibold text-ink mb-2">{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-block py-[3px] hover:underline hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
                {c.title === "Studio" && (
                  <li>
                    <CookieSettingsButton />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-4 flex flex-col sm:flex-row gap-2 justify-between">
          <p>© {new Date().getFullYear()} CapitalSites. A small Canadian web studio.</p>
          <p>capitalsitesottawa@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
