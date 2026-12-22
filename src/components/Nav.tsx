"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/* The order is the business: Custom AI first, then the products, then who it's for. Web Solutions covers pricing,
   portfolio and booking. The consultation button stays in reach at every width. */
const links = [
  { href: "/custom-ai", label: "Custom AI" },
  { href: "/products", label: "AI Products" },
  { href: "/solutions", label: "Industries" },
  { href: "/services", label: "Web Solutions" },
  { href: "/about", label: "About" },
];
const more = [
  { href: "/custom-ai/how-we-work", label: "How a project works" },
  { href: "/pricing", label: "Website pricing" },
  { href: "/portfolio", label: "Concept websites" },
  { href: "/resources", label: "Free guides and calculators" },
  { href: "/contact", label: "Contact" },
];
const consult = { href: "/contact?service=custom-ai", label: "Request a consultation", short: "Get in touch" };
/** Custom AI pages for one industry belong under Industries in the menu. */
function isActive(pathname: string, href: string) {
  if (pathname.startsWith("/custom-ai/industries/")) return href === "/solutions";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-line text-ink"
      // A link to the page you're on changes nothing the effect above can see, so close on the click itself.
      onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}
      // Tabbing past the last link must not put focus underneath the open menu.
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <nav aria-label="Main" className="wrap h-[68px] flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 min-h-11" aria-label="CapitalSites home">
          <Image src="/logo-mark.png" alt="" width={256} height={295} priority className="h-9 w-auto" />
          <span className="font-[family-name:var(--font-display)] text-[20px] font-bold tracking-[-0.025em]">CapitalSites</span>
        </Link>
        <ul className="hidden lg:flex items-center gap-7 text-[15px] font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(pathname, l.href) ? "page" : undefined}
                className="inline-flex items-center min-h-11 underline-offset-[8px] decoration-2 decoration-red hover:underline aria-[current=page]:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href={consult.href} data-cta="primary" className="pill pill-red pill-sm hidden! min-[360px]:inline-flex!">
            <span className="sm:hidden">{consult.short}</span>
            <span className="hidden sm:inline">{consult.label}</span>
          </Link>
          <button
            ref={toggle}
            type="button"
            className="lg:hidden -mr-2 w-11 h-11 inline-flex items-center justify-center"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 8h18M3 16h18" />}
            </svg>
          </button>
        </div>
      </nav>
      {/* Kept in the page while closed, so aria-controls always points at something. */}
      <div id="mobile-menu" hidden={!open} className="lg:hidden border-t border-line bg-white max-h-[calc(100dvh-68px)] overflow-y-auto">
        <div className="wrap py-5">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className="flex items-center min-h-[52px] font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-[-0.02em] aria-[current=page]:text-red"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 pt-4 border-t border-line">
            {more.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined} className="flex items-center min-h-11 text-[17px] text-ink-2 aria-[current=page]:text-red">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
