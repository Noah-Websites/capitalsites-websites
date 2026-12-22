import Link from "next/link";
import { Arrow, CONSULT, ConsultClosing, GoRows, Journey, ProductRows, Safeguards, Section, Stage } from "@/components/ai";
import { ChevLink, Pill } from "@/components/ui";
import { AvailabilityBadge } from "@/components/offers";
import { capabilities } from "@/data/custom-ai";
import { firstYearNote, getOffer, priceFigure, priceNote } from "@/data/offers";
import { customAiHub, howWeWork, industryEntries, productsHub, servicePages, webHub } from "@/data/pages";
import { catalogueStatus, products } from "@/data/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Custom AI and Automation for Business | CapitalSites",
  description:
    "Custom AI, workflow automation and software integration for Canadian businesses. We take on the repetitive work, and a person approves what matters.",
  path: "/",
});

/** Outcomes in the owner's words, each leading to the page that deals with it. */
const outcomes = [
  { title: "Catch the enquiries you're missing", text: "Requests that arrive at night, on weekends or while you're with a customer.", href: "/custom-ai/capture-every-enquiry" },
  { title: "Follow up every lead", text: "The right one first, with a reply ready for you to approve.", href: "/custom-ai/capture-every-enquiry" },
  { title: "Cut the administrative work", text: "Notes, proposals and routine messages prepared for you.", href: "/custom-ai/reduce-admin-work" },
  { title: "Stop typing things twice", text: "Invoices and forms read, checked and ready to enter.", href: "/custom-ai/reduce-admin-work" },
  { title: "Get your software working together", text: "Information entered once and passed to the tools that need it.", href: "/custom-ai/connect-your-software" },
];

const webOffers = [getOffer("fix"), getOffer("plan")];

export default function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap pt-12 md:pt-20 pb-14 md:pb-20">
          <h1 className="h-hero max-w-[1060px]">
            <span className="block">Less time on admin. </span>
            <span className="block">You still decide.</span>
          </h1>
          <div className="mt-8 md:mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="lead max-w-[640px]">
              CapitalSites builds custom AI and automation for Canadian businesses. It takes on the repetitive work, connects
              to software you already use and stops for your approval where it counts.
            </p>
            <div className="flex flex-wrap gap-3">
              <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
              <Pill href={customAiHub.path} variant="ghost">
                See what we build
              </Pill>
            </div>
          </div>
        </div>
      </section>

      <Stage title="See how the work gets done." show={["ai-lead-manager", "ai-document-processor", "ai-administrative-assistant"]} />

      <Section id="outcomes" title="What would you hand over first?" lead="Start with the job that costs you the most time. The technology comes second.">
        <GoRows items={outcomes} />
      </Section>

      {/* Three divisions. The sizes follow the business: Custom AI is the main one. */}
      <section className="bg-snow" aria-labelledby="divisions">
        <div className="wrap py-20 md:py-28">
          <h2 id="divisions" className="h-sec max-w-[820px]">
            Built for you, or built to be shared.
          </h2>
          <div className="mt-10 md:mt-14 grid gap-4 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-2">
            <div className="bg-night text-white on-dark rounded-[10px] p-7 md:p-12 lg:row-span-2 flex flex-col">
              <h3 className="h-sec">CapitalSites Custom AI Solutions</h3>
              <p className="lead mt-4 max-w-[560px]">
                One system for one job in your business, scoped and quoted in writing before we build anything.
              </p>
              <ul className="mt-10 mb-10 grid gap-x-10 sm:grid-cols-2">
                {capabilities.map((c) => (
                  <li key={c.id} className="border-t border-white/25">
                    <Link href={`${customAiHub.path}#${c.id}`} className="flex items-center justify-between gap-4 min-h-[60px] py-3 text-[17px] font-medium underline-offset-4 hover:underline">
                      {c.name}
                      <Arrow className="w-5 h-5 flex-none" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Pill href={CONSULT.href} variant="white">
                  {CONSULT.label}
                </Pill>
              </div>
            </div>
            <div className="bg-white rounded-[10px] p-7 md:p-9 flex flex-col">
              <h3 className="text-[26px] font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em] leading-[1.15]">CapitalSites AI Products</h3>
              <p className="mt-3 mb-6 text-[17px] leading-[1.5] text-ink-2">
                Eight products for common jobs, each with its current status shown.
              </p>
              <p className="mt-auto">
                <ChevLink href={productsHub.path}>See all eight products</ChevLink>
              </p>
            </div>
            <div className="bg-white rounded-[10px] p-7 md:p-9 flex flex-col">
              <h3 className="text-[26px] font-[family-name:var(--font-display)] font-semibold tracking-[-0.02em] leading-[1.15]">CapitalSites Web Solutions</h3>
              <p className="mt-3 mb-6 text-[17px] leading-[1.5] text-ink-2">
                Website repair, new websites and online booking, at published prices.
              </p>
              <p className="mt-auto">
                <ChevLink href={webHub.path}>See web services</ChevLink>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section id="journey" title="From first call to daily use." lead="You see the scope, the price and the test results before anything goes live.">
        <Journey />
        <p className="mt-12">
          <ChevLink href={howWeWork.path}>Read how a project works</ChevLink>
        </p>
      </Section>

      <Section id="control" tone="black" title="You stay in control of it." lead="AI makes mistakes. We design for that, on every project.">
        <Safeguards />
      </Section>

      <Section id="products" title="AI products, and where each one stands." lead={catalogueStatus()}>
        <ProductRows items={products} />
      </Section>

      <section className="bg-snow" aria-labelledby="industries">
        <div className="wrap py-20 md:py-28 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 id="industries" className="h-sec">Work on site? Run the office from there.</h2>
            <p className="lead mt-4">
              Contractors and home-service companies lose hours to quotes, follow-ups and supplier invoices. Here&apos;s
              where we think AI could help, and where it shouldn&apos;t decide.
            </p>
          </div>
          <div>
            <GoRows
              items={[
                { title: industryEntries[0].name, text: industryEntries[0].blurb, href: industryEntries[0].path },
                { title: "Other industries", text: "Cleaning companies, auto shops and other service businesses.", href: "/solutions" },
              ]}
            />
          </div>
        </div>
      </section>

      <Section id="web" title="Need your website sorted first?" lead="We still fix, build and look after websites. These two are available now.">
        <ul className="grid gap-x-12 md:grid-cols-2">
          {webOffers.map((o) => (
            <li key={o.slug} className="border-t border-line py-7">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{o.name}</h3>
                <AvailabilityBadge availability={o.availability} label={o.badge} />
              </div>
              <p className="mt-2 text-[17px] leading-[1.5] text-ink-2">{o.summary}</p>
              <p className="mt-3 text-[17px] leading-[1.5]">
                <strong className="font-semibold tabular">{priceFigure(o)} CAD</strong> {priceNote(o)}
                {o.slug === "plan" && ` (${firstYearNote()})`}.
              </p>
              <p className="mt-4">
                <ChevLink href={o.slug === "fix" ? servicePages.repair.path : servicePages.websites.path}>
                  {o.slug === "fix" ? "How the Website Fix works" : "How the Website Plan works"}
                </ChevLink>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <ConsultClosing
        title="Tell us about the job you'd hand over."
        text="A few sentences is enough. We'll tell you whether AI makes sense for it, and what we'd build first."
        secondary={{ href: "/custom-ai/how-we-work", label: "See how a project works" }}
      />
    </>
  );
}
