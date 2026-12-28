import Link from "next/link";
import Image from "next/image";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { CURRENCY_NOTE } from "@/data/offers";
import { aboutPage, calculators, contactPage, guides, howPage, privacyPage, servicesPage, websitesPage } from "@/data/pages";
import { SLOGAN } from "@/lib/seo";

const cols = [
  { title: "CapitalSites", pages: [servicesPage, howPage, aboutPage, contactPage, websitesPage, privacyPage] },
  { title: "Free guides for contractors", pages: Object.values(guides) },
  { title: "Free calculators", pages: Object.values(calculators) },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-line text-ink-2 text-[14px] leading-[1.5]">
      {/* Netlify puts its "Powered by Netlify" badge at the bottom right (fixed, 64 px tall). On the Free plan it can be
          switched off only for teams made before October 30, 2026, and ours is newer. pb-28 lets the last line clear it. */}
      <div className="wrap pt-14 pb-28">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1.5fr_1fr] lg:gap-x-20">
          <Link href="/" className="inline-block justify-self-start" aria-label="CapitalSites home">
            <Image src="/logo-full.png" alt="CapitalSites" width={424} height={411} className="h-24 w-auto" loading="eager" fetchPriority="low" />
          </Link>
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="mb-2 text-[14px] font-semibold text-ink">{c.title}</h2>
              <ul>
                {c.pages.map((p) => (
                  <li key={p.path}>
                    <Link href={p.path} className="inline-block py-1 hover:text-ink hover:underline">
                      {p.name}
                    </Link>
                  </li>
                ))}
                {c.pages[0] === servicesPage && (
                  <li>
                    <CookieSettingsButton />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6 space-y-1">
          <p>
            © {new Date().getFullYear()} CapitalSites, Ontario, Canada. {SLOGAN}{" "}
            <a href="mailto:capitalsitesottawa@gmail.com" className="hover:text-ink hover:underline">
              capitalsitesottawa@gmail.com
            </a>
          </p>
          <p>Product names on this site belong to their owners. We aren&apos;t affiliated with them. {CURRENCY_NOTE}</p>
        </div>
      </div>
    </footer>
  );
}
