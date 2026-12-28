import type { ReactNode } from "react";
import { Breadcrumbs, Closing, JsonLd, Related } from "@/components/marketing";
import { resourcesHub, type PageEntry } from "@/data/pages";
import { SITE_URL } from "@/lib/seo";

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** A guide in the resource centre: one column of text, then related pages and one next step. */
export function Guide({
  page,
  description,
  lead,
  children,
  related,
  closing,
}: {
  page: PageEntry;
  description: string;
  lead: string;
  children: ReactNode;
  related: PageEntry[];
  closing: { title: string; text: string; primary: { href: string; label: string } };
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: page.name,
          description,
          datePublished: page.published ?? page.updated,
          dateModified: page.updated,
          inLanguage: "en-CA",
          mainEntityOfPage: `${SITE_URL}${page.path}`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <article className="bg-white px-6 pt-10 md:pt-14 pb-24 md:pb-32">
        <div className="max-w-[680px] mx-auto">
          <Breadcrumbs trail={[resourcesHub, page]} />
          <h1 className="display text-[40px] sm:text-[48px] md:text-[56px] mt-10">{page.name}</h1>
          <p className="subhead text-[19px] md:text-[24px] text-ink-2 mt-5">{lead}</p>
          <p className="text-[14px] text-ink-2 mt-5">
            By CapitalSites. Updated <time dateTime={page.updated}>{longDate(page.updated)}</time>
          </p>
          <div className="mt-10 border-t border-line pt-2">{children}</div>
        </div>
      </article>
      <Related title="Read next." pages={related} />
      <Closing {...closing} />
    </>
  );
}

export function H({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="headline text-[32px] md:text-[36px] mt-14">
      {children}
    </h2>
  );
}
export function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-[19px] md:text-[21px] font-semibold tracking-[-0.015em] mt-8">{children}</h3>;
}
export function P({ children }: { children: ReactNode }) {
  return <p className="text-[17px] md:text-[19px] leading-[1.6] mt-4">{children}</p>;
}
export function Ul({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 mt-4 space-y-2.5 text-[17px] md:text-[19px] leading-[1.55]">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}
export function Ol({ items }: { items: ReactNode[] }) {
  return (
    <ol className="list-decimal pl-6 mt-4 space-y-2.5 text-[17px] md:text-[19px] leading-[1.55] marker:font-semibold">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ol>
  );
}

/** A message to copy. Words in [brackets] are the reader's to fill in. */
export function Message({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="mt-6 rounded-2xl bg-snow p-5 sm:p-6">
      <figcaption className="text-[15px] font-semibold">{title}</figcaption>
      <p className="mt-2 text-[17px] leading-[1.55] select-all">{children}</p>
    </figure>
  );
}

export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-3 hover:text-red">
      {children}
    </a>
  );
}
