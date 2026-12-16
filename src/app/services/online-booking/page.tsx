import { AvailabilityBadge } from "@/components/offers";
import { CheckList, Closing, DarkHero, Faq, Related, SectionTitle, ServiceSchema } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { contactHref, getOffer, paymentOf, priceFigure, priceNote } from "@/data/offers";
import { guidePages, servicePages, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const booking = getOffer("booking");
const page = servicePages.booking;
const description = `Let customers book a visit in your own Google Calendar, with your hours and travel time. ${priceFigure(booking)} CAD one-time. Setups start from December 23.`;

export const metadata = pageMeta({ title: "Online Booking Setup for Small Business | CapitalSites", description, path: page.path });

const settings = [
  { title: "Your real hours.", text: "Customers see only the times you want to work. Evenings and days off stay yours." },
  { title: "Time to drive.", text: "A gap before and after each visit, so a booking across town doesn't start the minute another one ends." },
  { title: "Enough notice.", text: "Nobody books a visit for an hour from now unless you want them to." },
  { title: "Holidays closed.", text: "We block the days you're away, so you don't have to cancel on people." },
];

const good = ["Estimate visits and walk-throughs", "Consultations and call-backs", "Drop-offs and single appointments"];
const notYet = [
  "Routes or crews that need to be planned together",
  "Weekly or monthly rounds that repeat for each customer",
  "Businesses that need deposits taken at booking",
];

const faqs = [
  { q: "Do I need a paid Google plan?", a: "Not for the basics. A free Google account includes one booking page and confirmation emails. Automatic reminders need a paid Google plan, which you'd pay Google for directly." },
  { q: "Who owns the booking page?", a: "You do. It's in your own Google account. If we stop working together, it stays where it is." },
  { q: "Can you set up another booking tool?", a: "Ask us. We set up other tools only after we've tested them, and we'll tell you if we haven't." },
  { q: "When can you set it up?", a: "You can ask about it now. Setups start from December 23, subject to our readiness checks and confirmed availability. We agree on the date with you in writing." },
  { q: "How do I pay?", a: paymentOf(booking) },
  {
    q: "Can I set it up myself?",
    a: (
      <>
        Yes. Our guide goes through every setting that matters.{" "}
        <ChevLink href={guidePages.booking.path}>Set up Google Calendar booking</ChevLink>
      </>
    ),
  },
];

export default function OnlineBookingPage() {
  return (
    <>
      <ServiceSchema name="Online Booking" description="Booking set up in Google Calendar appointment schedules, in the customer's own Google account." path={page.path} serviceType="Online booking setup" />
      <DarkHero
        trail={[{ path: "/services", name: "Services" }, page]}
        title="Let customers pick the time."
        lead="They choose a free slot. It lands in your Google Calendar. No more “does Tuesday work?” from the top of a ladder. Setups start from December 23."
      >
        <Pill href={contactHref("booking")}>{booking.cta}</Pill>
        <ChevLink href={guidePages.booking.path}>Or do it yourself</ChevLink>
      </DarkHero>

      <section className="bg-white px-6 py-24 md:py-32">
        <SectionTitle title="Set up for real visits." lead="Turning booking on is easy. The settings are what keep your day from falling apart." />
        <dl className="mt-12 max-w-[1024px] mx-auto grid gap-x-10 sm:grid-cols-2">
          {settings.map((s) => (
            <div key={s.title} className="border-t border-line py-6">
              <dt className="text-[21px] font-semibold tracking-[-0.015em]">{s.title}</dt>
              <dd className="text-[17px] text-ink-2 mt-2 leading-[1.45]">{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="tile tile-snow px-6 py-24 md:py-32">
        <div className="max-w-[1024px] mx-auto grid gap-12 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="headline text-[36px] md:text-[48px]">{booking.name}</h2>
              <AvailabilityBadge availability={booking.availability} label={booking.badge} />
            </div>
            <p className="display tabular text-[60px] sm:text-[72px] md:text-[88px] leading-none mt-8">{priceFigure(booking)}</p>
            <p className="text-[15px] text-ink-2 mt-2">CAD, {priceNote(booking)}</p>
            <p className="text-[17px] text-ink-2 mt-6 leading-[1.5] max-w-[520px]">{booking.description}</p>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">A good fit for</h3>
              <div className="mt-4">
                <CheckList items={good} />
              </div>
            </div>
            <div>
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">Not the right tool for</h3>
              <ul className="mt-4 list-disc pl-5 space-y-2 text-[17px] text-ink-2 leading-[1.45]">
                {notYet.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="text-[15px] text-ink-2 mt-4 leading-[1.5]">
                Those jobs usually need field-service software. We&apos;d sooner tell you that than sell you a setup that
                doesn&apos;t fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Faq items={faqs} />
      <Related pages={[guidePages.booking, guidePages.enquiries, solutionPages.contractors, solutionPages.automotive]} />
      <Closing
        title="How do customers book today?"
        text="Tell us which calendar you use and what kind of visits you take. We'll say whether this fits."
        primary={{ href: contactHref("booking"), label: booking.cta }}
      />
    </>
  );
}
