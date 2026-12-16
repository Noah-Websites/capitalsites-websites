import type { ReactNode } from "react";
import { Breadcrumbs, Closing, JsonLd, Related } from "@/components/marketing";
import { resourcesHub, type PageEntry } from "@/data/pages";
import { SITE_URL } from "@/lib/seo";

/** Shared layout for the calculators: the tool first, then how it works and what to do with the result. */
export default function CalculatorPage({
  page,
  title,
  lead,
  description,
  tool,
  formula,
  limits,
  next,
  related,
  closing,
}: {
  page: PageEntry;
  title: string;
  lead: string;
  description: string;
  tool: ReactNode;
  formula: string[];
  limits: string[];
  next: { title: string; text: ReactNode }[];
  related: PageEntry[];
  closing: { title: string; text: string; primary: { href: string; label: string } };
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: page.name,
          description,
          url: `${SITE_URL}${page.path}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          inLanguage: "en-CA",
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <section className="bg-white text-center px-6 pt-10 md:pt-14 pb-14">
        <Breadcrumbs trail={[resourcesHub, page]} center />
        <h1 className="display text-[48px] md:text-[72px] mt-10 max-w-[900px] mx-auto">{title}</h1>
        <p className="subhead text-[19px] md:text-[24px] mt-5 text-ink-2 max-w-[680px] mx-auto">{lead}</p>
      </section>
      <section className="bg-snow px-3 md:px-6 py-14 md:py-20" aria-label={page.name}>
        {tool}
        <noscript>
          <p className="max-w-[1024px] mx-auto mt-6 text-[17px]">
            The calculator needs JavaScript. The formula below works on paper too.
          </p>
        </noscript>
      </section>
      <section className="bg-white px-6 py-24 md:py-32">
        <div className="max-w-[1024px] mx-auto grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="headline text-[32px] md:text-[36px]">How it&apos;s worked out</h2>
            <ol className="list-decimal pl-5 mt-5 space-y-3 text-[17px] leading-[1.5] text-ink-2">
              {formula.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="headline text-[32px] md:text-[36px]">What it can&apos;t tell you</h2>
            <ul className="list-disc pl-5 mt-5 space-y-3 text-[17px] leading-[1.5] text-ink-2">
              {limits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-[1024px] mx-auto mt-20">
          <h2 className="headline text-[36px] md:text-[48px]">What to do with the number.</h2>
          <ol className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {next.map((n) => (
              <li key={n.title} className="border-t border-line py-6">
                <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{n.title}</h3>
                <div className="text-[17px] text-ink-2 mt-2 leading-[1.5]">{n.text}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Related pages={related} />
      <Closing {...closing} />
    </>
  );
}
