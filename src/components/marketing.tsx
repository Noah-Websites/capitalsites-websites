import { ChevLink } from "@/components/ui";
import type { PageEntry } from "@/data/pages";
import { SITE_URL } from "@/lib/seo";

/** Shared by the guides, the calculators and the service pages. Visual rules: DESIGN.md. */

export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so page text can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Related({ title = "Read next.", pages }: { title?: string; pages: PageEntry[] }) {
  return (
    <section className="bg-snow">
      <div className="mx-auto max-w-[728px] px-6 py-20 md:py-28">
        <h2 className="h-tile">{title}</h2>
        <ul className="mt-8 border-b border-line">
          {pages.map((p) => (
            <li key={p.path} className="border-t border-line py-5">
              <ChevLink href={p.path}>{p.name}</ChevLink>
              <p className="mt-1 text-[15px] leading-[1.45] text-ink-2">{p.blurb}</p>
            </li>
          ))}
        </ul>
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
