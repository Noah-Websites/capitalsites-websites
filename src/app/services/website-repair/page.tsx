import FixTerms from "@/components/FixTerms";
import { AvailabilityBadge } from "@/components/offers";
import { CheckList, Closing, DarkHero, Faq, Related, SectionTitle, ServiceSchema } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { contactHref, getOffer, priceFigure, priceNote } from "@/data/offers";
import { calculatorPages, guidePages, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const fix = getOffer("fix");
const page = servicePages.repair;
const description = `Broken contact form, dead button or wrong phone link? We fix one website problem for ${priceFigure(fix)} CAD. You pay after it works. Ottawa, London and remote.`;

export const metadata = pageMeta({ title: "Website Repair: Forms, Buttons & Links Fixed | CapitalSites", description, path: page.path });

const symptoms = [
  { title: "The form says “sent”, but nothing arrives.", text: "Customers think you ignored them. You think nobody wrote." },
  { title: "The Book Now button goes nowhere.", text: "It opens an error page, an old calendar or a tool you stopped paying for." },
  { title: "Tapping the phone number does nothing.", text: "On a phone, the number should start a call. Often it's only text, or it dials an old line." },
  { title: "Part of the page breaks on a phone.", text: "A menu that won't open, or a button that sits off the edge of the screen." },
];

const faqs = [
  {
    q: "What counts as one problem?",
    a: "One thing a customer can't do, such as send your form or tap your number. If we find a second problem, we tell you. We don't add it to the bill.",
  },
  {
    q: "What do you need from me?",
    a: "The address of the page, what you expected to happen and what happened instead. If we go ahead, we agree on how we get access. Please don't send passwords through the contact form.",
  },
  {
    q: "What if you can't fix it?",
    a: "Then there's no charge. We tell you what we found, so you can take it to whoever looks after the site.",
  },
  {
    q: "Is it better to fix the site or replace it?",
    a: "If one thing is broken and the rest does its job, fix it. If you can't update the site, it doesn't work on phones, or the same things keep breaking, a rebuild usually makes more sense. We'll say which one we'd choose.",
  },
  {
    q: "Can I try to fix it myself first?",
    a: (
      <>
        Yes, and for contact forms it&apos;s worth ten minutes.{" "}
        <ChevLink href={guidePages.form.path}>Follow the contact form guide</ChevLink>
      </>
    ),
  },
];

export default function WebsiteRepairPage() {
  return (
    <>
      <ServiceSchema name="Website Fix" description={fix.description} path={page.path} serviceType="Website repair" />
      <DarkHero
        trail={[{ path: "/services", name: "Services" }, page]}
        title="One broken thing. Fixed."
        lead={`Website repair for small businesses. We agree on one problem and fix it for ${priceFigure(fix)} CAD. You pay only after it works.`}
      >
        <Pill href={contactHref("fix")}>{fix.cta}</Pill>
        <ChevLink href="#terms">Read the terms</ChevLink>
      </DarkHero>

      <section className="bg-white px-6 py-24 md:py-32">
        <SectionTitle title="Does this sound familiar?" lead="These are small faults. They cost you customers because nobody tells you about them." />
        <dl className="mt-12 max-w-[1024px] mx-auto grid gap-x-10 sm:grid-cols-2">
          {symptoms.map((s) => (
            <div key={s.title} className="border-t border-line py-6">
              <dt className="text-[21px] font-semibold tracking-[-0.015em]">{s.title}</dt>
              <dd className="text-[17px] text-ink-2 mt-2 leading-[1.45]">{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="terms" className="tile tile-snow px-6 py-24 md:py-32 scroll-mt-14">
        <div className="max-w-[1024px] mx-auto grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="headline text-[36px] md:text-[48px]">{fix.name}</h2>
              <AvailabilityBadge availability={fix.availability} label={fix.badge} />
            </div>
            <p className="display tabular text-[60px] sm:text-[72px] md:text-[88px] leading-none mt-8">{priceFigure(fix)}</p>
            <p className="text-[15px] text-ink-2 mt-2">CAD, {priceNote(fix)}.</p>
            <div className="mt-8">
              <CheckList items={fix.includes} />
            </div>
          </div>
          <FixTerms />
        </div>
      </section>

      <Faq items={faqs} />
      <Related pages={[guidePages.form, guidePages.checklist, calculatorPages.missed]} />
      <Closing
        title="What's broken?"
        text="Tell us the page and the problem. You'll have the scope and the price in writing before any work starts."
        primary={{ href: contactHref("fix"), label: fix.cta }}
      />
    </>
  );
}
