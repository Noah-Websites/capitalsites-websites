import Rise from "@/components/Rise";
import { Pill, Chevron, ChevLink, MacBook, IPhone } from "@/components/ui";
import { firstYearNote, getOffer, priceLine } from "@/data/offers";
import { assessmentPage, servicePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const plan = getOffer("plan");
const premium = getOffer("premium");
const planLine = `${plan.name} · ${priceLine(plan)} (${firstYearNote()})`;
const premiumLine = `${premium.name} · ${priceLine(premium)}`;

const projects = [
  {
    slug: "ironhill",
    name: "Ironhill",
    location: "Carleton Place, Lanark County",
    plan: planLine,
    desc: "Concept site for an excavation and general contracting company. Services, a service-area map, the kind of work they do, and a three-step quote request with call buttons on every screen.",
    tile: "tile-snow",
  },
  {
    slug: "fade-and-co",
    name: "Fade & Co.",
    location: "Kensington, Calgary",
    plan: planLine,
    desc: "Concept site for a neighbourhood barbershop. A price board where every cut links straight to booking, today's hours at a glance, and a booking request form.",
    tile: "tile-black on-dark",
  },
  {
    slug: "ember-kitchen",
    name: "Ember Kitchen",
    location: "North End, Halifax",
    plan: planLine,
    desc: "Concept site for a wood-fired restaurant. Tonight's menu with prices, whether the kitchen is open now, and a reservation request form.",
    tile: "tile-snow",
  },
  {
    slug: "maison-noir",
    name: "Maison Noir",
    location: "Centretown, Ottawa",
    plan: premiumLine,
    desc: "Concept storefront for a clothing boutique. Products with size selection, a working shopping bag, a lookbook and store FAQs. Checkout is switched off in the demo.",
    tile: "tile-ink on-dark",
  },
];

export const metadata = pageMeta({
  title: "Concept websites — CapitalSites",
  description:
    "Four concept websites showing what CapitalSites builds on the Website Plan and Premium Website. Concepts, not paying clients.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-white text-center px-6 pt-20 md:pt-28 pb-14">
        <h1 className="display text-[48px] sm:text-[64px] md:text-[88px]">Concept websites.</h1>
        <p className="subhead text-[19px] md:text-[24px] mt-5 text-ink-2 max-w-[680px] mx-auto">
          Four example sites showing what we&apos;d build at each plan. These are concepts, not paying clients. Real
          client work will be added as projects launch.
        </p>
      </section>

      <div className="bg-white px-3 pb-3 space-y-3">
        {projects.map((p) => (
          <section key={p.slug} className={`tile ${p.tile} card-tile pt-16 md:pt-20 text-center`}>
            <Rise className="px-6">
              <h2 className="display text-[48px] md:text-[72px]">{p.name}</h2>
              <p className="text-[15px] font-semibold opacity-80 mt-2">{p.location} · Concept</p>
              <p className="subhead text-[17px] md:text-[21px] mt-3 max-w-[620px] mx-auto opacity-85">{p.desc}</p>
              <p className="text-[15px] font-semibold mt-4">{p.plan}</p>
              <p className="text-[13px] opacity-70 mt-2">Single-page demonstration. The business is fictional.</p>
              <div className="mt-6">
                {/* Plain anchor: the demos are static HTML files, not Next.js routes. */}
                <a href={`/demos/${p.slug}/index.html`} className="chev">
                  View the demo site
                  <Chevron />
                </a>
              </div>
            </Rise>
            <Rise className="mt-12 px-6 relative">
              <a href={`/demos/${p.slug}/index.html`} className="block max-w-[860px] mx-auto translate-y-[8%]" aria-label={`Open the ${p.name} demo`}>
                <div className="hidden sm:block">
                  <MacBook src={`/shots/${p.slug}-desktop.jpg`} alt={`${p.name} concept website on a laptop`} />
                </div>
                <div className="sm:hidden w-[62%] mx-auto">
                  <IPhone src={`/shots/${p.slug}-mobile.jpg`} alt={`${p.name} concept website on a phone`} />
                </div>
              </a>
            </Rise>
          </section>
        ))}
      </div>

      <section className="bg-white text-center px-6 py-24 md:py-32">
        <h2 className="headline text-[40px] md:text-[56px]">Want this for your business?</h2>
        <p className="subhead text-[19px] md:text-[21px] text-ink-2 mt-3 max-w-[620px] mx-auto">
          Start with the free assessment. If you need a new site, we&apos;ll quote it based on what needs fixing.
        </p>
        <div className="mt-8">
          <Pill href={assessmentPage.path}>Take the free assessment</Pill>
        </div>
        <div className="mt-6">
          <ChevLink href={servicePages.websites.path}>What&apos;s included in a website</ChevLink>
        </div>
        <div className="mt-3">
          <ChevLink href="/demo">Try the operations demo</ChevLink>
        </div>
      </section>
    </>
  );
}
