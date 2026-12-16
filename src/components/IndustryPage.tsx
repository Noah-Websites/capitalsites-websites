import type { ReactNode } from "react";
import { CheckList, Closing, DarkHero, Faq, OfferRows, Related, SectionTitle } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import type { ServiceSlug } from "@/data/offers";
import { assessmentPage, solutionsHub, type PageEntry } from "@/data/pages";

export type Industry = {
  page: PageEntry;
  title: string;
  lead: string;
  problemsTitle: string;
  /** What goes wrong, and something to do about it today without buying anything. */
  problems: { title: string; text: string; today: string; link?: { href: string; label: string } }[];
  askTitle: string;
  askLead: string;
  ask: ReactNode[];
  offersTitle: string;
  offersLead: string;
  offers: { slug: ServiceSlug; use: string }[];
  example: { title: string; text: string; links: { href: string; label: string }[] };
  /** A made-up request, showing what the owner would receive if the form asked the right questions. */
  sample: { label: string; value: string }[];
  faqs: { q: string; a: ReactNode }[];
  related: PageEntry[];
  closing: { title: string; text: string };
};

/** Shared layout for /solutions/*. Each page brings its own problems, form questions and answers. */
export default function IndustryPage({ c }: { c: Industry }) {
  return (
    <>
      <DarkHero trail={[solutionsHub, c.page]} title={c.title} lead={c.lead}>
        <Pill href={assessmentPage.path}>Take the free assessment</Pill>
        <ChevLink href="#services">See what we can set up</ChevLink>
      </DarkHero>

      <section className="bg-white px-6 py-24 md:py-32">
        <SectionTitle title={c.problemsTitle} lead="And what you can do about it today, without buying anything." />
        <ol className="mt-12 max-w-[1024px] mx-auto">
          {c.problems.map((p) => (
            <li key={p.title} className="border-t border-line py-8 grid gap-x-12 gap-y-4 md:grid-cols-2">
              <div>
                <h3 className="text-[21px] md:text-[24px] font-semibold tracking-[-0.015em]">{p.title}</h3>
                <p className="text-[17px] text-ink-2 mt-2 leading-[1.5]">{p.text}</p>
              </div>
              <div>
                <h4 className="text-[15px] font-semibold">Do this today</h4>
                <p className="text-[17px] text-ink-2 mt-1 leading-[1.5]">{p.today}</p>
                {p.link && (
                  <p className="mt-3">
                    <ChevLink href={p.link.href}>{p.link.label}</ChevLink>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="tile tile-snow px-6 py-24 md:py-32">
        <div className="max-w-[1024px] mx-auto grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="headline text-[36px] md:text-[48px]">{c.askTitle}</h2>
            <p className="text-[17px] md:text-[19px] text-ink-2 mt-4 leading-[1.5] max-w-[480px]">{c.askLead}</p>
          </div>
          <CheckList items={c.ask} />
        </div>
        <figure className="max-w-[1024px] mx-auto mt-14 card-tile bg-white p-7 sm:p-10">
          <figcaption className="text-[21px] font-semibold tracking-[-0.015em]">
            What you&apos;d get <span className="font-normal text-ink-2">(a made-up request)</span>
          </figcaption>
          <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
            {c.sample.map((r) => (
              <div key={r.label} className="border-t border-line py-4">
                <dt className="text-[14px] text-ink-2">{r.label}</dt>
                <dd className="text-[17px] mt-0.5 leading-[1.45]">{r.value}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </section>

      <section id="services" className="bg-white px-6 py-24 md:py-32 scroll-mt-14">
        <SectionTitle title={c.offersTitle} lead={c.offersLead} />
        <div className="mt-12 max-w-[1024px] mx-auto">
          <OfferRows items={c.offers} />
          <p className="text-[15px] text-ink-2 mt-6">All prices in CAD. Each label shows where that service stands today.</p>
        </div>
      </section>

      <section className="tile tile-black on-dark px-6 py-24 md:py-32 text-center">
        <h2 className="headline text-[40px] md:text-[56px] text-white">{c.example.title}</h2>
        <p className="subhead text-[19px] md:text-[24px] mt-3 text-night-muted max-w-[720px] mx-auto">{c.example.text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {c.example.links.map((l) => (
            <ChevLink key={l.href} href={l.href}>
              {l.label}
            </ChevLink>
          ))}
        </div>
      </section>

      <Faq items={c.faqs} />
      <Related pages={c.related} />
      <Closing
        title={c.closing.title}
        text={c.closing.text}
        primary={{ href: "/contact?service=not-sure", label: "Get in touch" }}
      />
    </>
  );
}
