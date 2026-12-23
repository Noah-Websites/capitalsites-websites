import type { ReactNode } from "react";
import Link from "next/link";
import { AvailabilityBadge } from "@/components/offers";
import { Check, ChevLink, Pill } from "@/components/ui";
import { availabilityInfo, contactHref, firstYearNote, getService, priceFigure, priceNote, type ServiceSlug } from "@/data/offers";
import { assessmentPage, detailPath, howWeWork, type PageEntry } from "@/data/pages";
import { SITE_URL } from "@/lib/seo";

/** Shared sections for the service, industry and resource pages. Visual rules: DESIGN.md. */

export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so page text can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

type Crumb = { path: string; name: string };
const HOME: Crumb = { path: "/", name: "Home" };

/** Visible breadcrumb trail plus the same trail as BreadcrumbList data. The last item is the current page. */
export function Breadcrumbs({ trail, onDark = false }: { trail: Crumb[]; onDark?: boolean }) {
  const all = [HOME, ...trail];
  return (
    <nav aria-label="Breadcrumb" className={`text-[14px] ${onDark ? "text-night-muted" : "text-ink-2"}`}>
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1`}>
        {all.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className={onDark ? "text-white" : "text-ink"}>
                {c.name}
              </span>
            ) : (
              <Link href={c.path} className="inline-block py-1 underline underline-offset-3 hover:no-underline">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
        }}
      />
    </nav>
  );
}

/** Opening of the website service and industry pages: the same left-aligned shape as the AI pages (PageHero). */
export function DarkHero({ trail, title, lead, roomy = false, children }: { trail: Crumb[]; title: string; lead: string; /** More space below, when the next section has its own colour. */ roomy?: boolean; children?: ReactNode }) {
  return (
    <section className="bg-white">
      <div className={`wrap pt-8 md:pt-10 ${roomy ? "pb-16 md:pb-24" : "pb-2 md:pb-4"}`}>
        <Breadcrumbs trail={trail} />
        <h1 className="h-page mt-10 md:mt-14 max-w-[960px]">{title}</h1>
        <p className="lead mt-6 max-w-[680px]">{lead}</p>
        {children && <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>}
      </div>
    </section>
  );
}

export function SectionTitle({ id, title, lead }: { id?: string; title: string; lead?: ReactNode }) {
  return (
    <div className="max-w-[1120px] mx-auto">
      <h2 id={id} className="h-sec max-w-[820px]">
        {title}
      </h2>
      {lead && <p className="lead mt-4 max-w-[680px]">{lead}</p>}
    </div>
  );
}

export function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 text-[17px] leading-[1.45]">
          <Check />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Offers as hairline rows: name, live availability, price, terms and the right link, all from offers.ts.
 * A service that isn't available always shows its status note, so it can't read as something to buy today.
 */
export function OfferRows({ items }: { items: { slug: ServiceSlug; use: string }[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map(({ slug, use }) => {
        const o = getService(slug);
        const available = o.availability === "available";
        const more = detailPath[slug];
        return (
          <li key={slug} className="py-7 grid gap-x-10 gap-y-4 md:grid-cols-[1.5fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{o.name}</h3>
                <AvailabilityBadge availability={o.availability} label={o.badge} />
              </div>
              <p className="text-[17px] text-ink-2 mt-2 leading-[1.45]">{use}</p>
              {!available && <p className="text-[15px] mt-2 leading-[1.45]">{availabilityInfo[o.availability].note}</p>}
            </div>
            <div>
              <p className="headline tabular text-[32px]">{priceFigure(o)}</p>
              <p className="text-[15px] text-ink-2 mt-1 leading-[1.45]">
                {priceNote(o)}
                {o.slug === "plan" && ` (${firstYearNote()})`}
              </p>
              <div className="mt-3">
                {more ? <ChevLink href={more}>How {o.name} works</ChevLink> : <ChevLink href={contactHref(slug)}>{o.cta}</ChevLink>}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Plain questions and answers, always visible. No FAQ markup. */
export function Faq({ items, title = "Common questions." }: { items: { q: string; a: ReactNode }[]; title?: string }) {
  return (
    <section className="bg-white px-6 py-24 md:py-32">
      <div className="max-w-[1120px] mx-auto grid gap-x-16 gap-y-8 lg:grid-cols-[320px_1fr]">
      <h2 className="h-sec">{title}</h2>
      <dl className="divide-y divide-line border-y border-line">
        {items.map(({ q, a }) => (
          <div key={q} className="py-6">
            <dt className="text-[19px] md:text-[21px] font-semibold tracking-[-0.015em]">{q}</dt>
            <dd className="mt-2 text-[17px] text-ink-2 leading-[1.5]">{a}</dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}

/** Text links to other pages, as hairline rows. */
export function PageLinks({ pages }: { pages: PageEntry[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {pages.map((p) => (
        <li key={p.path} className="py-5">
          <ChevLink href={p.path}>{p.name}</ChevLink>
          <p className="text-[15px] text-ink-2 mt-1 leading-[1.45]">{p.blurb}</p>
        </li>
      ))}
    </ul>
  );
}

export function Related({ title = "Useful next.", pages }: { title?: string; pages: PageEntry[] }) {
  return (
    <section className="tile tile-snow px-6 py-24 md:py-32">
      <div className="max-w-[1120px] mx-auto grid gap-x-16 gap-y-8 lg:grid-cols-[320px_1fr]">
        <h2 className="h-sec">{title}</h2>
        <div>
          <PageLinks pages={pages} />
        </div>
      </div>
    </section>
  );
}

/** Closing tile: one filled button and one outlined one. */
export function Closing({
  title,
  text,
  primary,
  // Automation pages stay with automation. The assessment starts with questions about a website.
  secondary = primary.href.includes("service=custom-ai") ? { href: howWeWork.path, label: "How it works" } : { href: assessmentPage.path, label: "Take the free assessment" },
}: {
  title: string;
  text: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="tile tile-ink on-dark px-6 py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto">
      <h2 className="h-sec max-w-[720px]">{title}</h2>
      <p className="text-[17px] md:text-[19px] leading-[1.5] text-white/90 mt-4 max-w-[620px]">{text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Pill href={primary.href}>{primary.label}</Pill>
        <Pill href={secondary.href} variant="ghost">
          {secondary.label}
        </Pill>
      </div>
      </div>
    </section>
  );
}

/** Service data for search engines: what it is, who provides it and where. No prices or ratings. */
export function ServiceSchema({ name, description, path, serviceType }: { name: string; description: string; path: string; serviceType: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name,
        description,
        serviceType,
        url: `${SITE_URL}${path}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Canada" },
      }}
    />
  );
}
