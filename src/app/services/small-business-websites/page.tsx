import { OfferCard } from "@/components/offers";
import { Closing, DarkHero, Faq, Related, SectionTitle, ServiceSchema } from "@/components/marketing";
import { ChevLink, IPhone, MacBook, Pill } from "@/components/ui";
import { contactHref, firstYearNote, getOffer, paymentOf, planNumbers, TERMS_NOTE } from "@/data/offers";
import { calculatorPages, guidePages, servicePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const plan = getOffer("plan");
const premium = getOffer("premium");
const n = planNumbers();
const page = servicePages.websites;
const description = `Small business websites built, hosted and looked after: ${n.upfront} upfront, ${n.monthly}/month with a ${n.months}-month commitment. Ottawa, London and across Canada.`;

export const metadata = pageMeta({ title: "Small Business Website Design in Ontario | CapitalSites", description, path: page.path });

const jobs = [
  {
    title: "Say what you do, and where.",
    text: "Your services and the towns you cover, in plain words near the top. Customers check this first, and search engines read it too.",
  },
  {
    title: "Make contact one tap away.",
    text: "A phone link, a short form or a booking page on every screen. We send test messages through it before launch.",
  },
  {
    title: "Show your real work.",
    text: "Your own photos and your own reviews. We don't fill gaps with stock photos of somebody else's crew.",
  },
  {
    title: "Stay correct.",
    text: "Hours, services and prices change. Minor changes are part of the monthly service, so the site doesn't slowly go out of date.",
  },
];

const faqs = [
  {
    q: "What does it cost in total?",
    a: `${paymentOf(plan)} The commitment is ${n.months} months.`,
  },
  {
    q: "How long does it take?",
    a: `${plan.includes[plan.includes.length - 1]}. We need your photos, your service list and your answers on time to keep to that.`,
  },
  {
    q: "I already have a website. Do I need a new one?",
    a: (
      <>
        Maybe not. If one thing is broken, a repair costs less.{" "}
        <ChevLink href={servicePages.repair.path}>See website repair</ChevLink>
      </>
    ),
  },
  {
    q: "Will it get me to the top of Google?",
    a: "Nobody can honestly promise that. We build the parts you control: clear pages, fast loading, correct titles and a sitemap. Your reviews, your location and your competitors matter too.",
  },
  {
    q: "What happens after the first year?",
    a: `The monthly price drops to ${n.after}. ${TERMS_NOTE}`,
  },
];

export default function SmallBusinessWebsitesPage() {
  return (
    <>
      <ServiceSchema name="Website Plan" description={plan.description} path={page.path} serviceType="Website design and maintenance" />
      <DarkHero
        trail={[{ path: "/services", name: "Services" }, page]}
        title="A website that brings you enquiries."
        lead={`Built for phones, connected to your email and kept up to date. ${n.upfront} upfront, then ${n.monthly}/month with a ${n.months}-month commitment (${firstYearNote()}).`}
      >
        <Pill href={contactHref("plan")}>{plan.cta}</Pill>
        <ChevLink href="#plans">Compare the two plans</ChevLink>
      </DarkHero>

      <section className="bg-white px-6 py-24 md:py-32">
        <SectionTitle title="Four jobs your website has." lead="A good-looking site that skips one of these still loses customers." />
        <ol className="mt-12 max-w-[1024px] mx-auto grid gap-x-10 sm:grid-cols-2">
          {jobs.map((j) => (
            <li key={j.title} className="border-t border-line py-6">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{j.title}</h3>
              <p className="text-[17px] text-ink-2 mt-2 leading-[1.45]">{j.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="tile tile-ink on-dark pt-24 md:pt-32 text-center">
        <div className="px-6">
          <h2 className="headline text-[40px] md:text-[56px]">See what we&apos;d build.</h2>
          <p className="subhead text-[19px] md:text-[24px] mt-3 text-white/90 max-w-[720px] mx-auto">
            Ironhill is a fictional excavation company. The site shows its work, its service area and a three-step quote
            request.
          </p>
          <div className="mt-6">
            <ChevLink href="/portfolio">See all four concept websites</ChevLink>
          </div>
        </div>
        <div className="mt-14 px-6">
          <div className="hidden sm:block max-w-[860px] mx-auto translate-y-[8%]">
            <MacBook src="/shots/ironhill-desktop.jpg" alt="Ironhill concept website on a laptop" />
          </div>
          <div className="sm:hidden w-[62%] max-w-[260px] mx-auto translate-y-[12%]">
            <IPhone src="/shots/ironhill-mobile.jpg" alt="Ironhill concept website on a phone" />
          </div>
        </div>
      </section>

      <section id="plans" className="bg-white px-3 pt-24 md:pt-32 pb-24 scroll-mt-14">
        <SectionTitle title="Two website plans." lead="Most service businesses need the first one." />
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          <OfferCard offer={plan} />
          <OfferCard offer={premium} />
        </div>
      </section>

      <Faq items={faqs} />
      <Related pages={[guidePages.checklist, calculatorPages.missed, solutionPages.contractors, solutionPages.cleaning]} />
      <Closing
        title="Tell us about your business."
        text="What you do, where you work and what customers should be able to do on your site."
        primary={{ href: contactHref("plan"), label: plan.cta }}
      />
    </>
  );
}
