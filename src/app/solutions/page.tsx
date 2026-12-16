import { Breadcrumbs, Closing, PageLinks, SectionTitle } from "@/components/marketing";
import { ChevLink } from "@/components/ui";
import { calculatorPages, guidePages, servicePages, solutionPages, solutionsHub } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Solutions for Service Businesses | CapitalSites",
  description:
    "Missed enquiries, quotes that go quiet and too many messages to book a visit: where to start, for contractors, cleaning companies and auto businesses.",
  path: solutionsHub.path,
});

/** Symptom, what usually causes it, and the first place to look. Available services and free guides only. */
const problems = [
  {
    title: "Customers say they wrote, and you never saw it.",
    cause: "Usually a contact form that stopped sending, or sends to an inbox nobody opens.",
    links: [
      { href: guidePages.form.path, label: "Check your form yourself" },
      { href: servicePages.repair.path, label: "Have it fixed" },
    ],
  },
  {
    title: "You call back, and they've hired someone else.",
    cause: "Requests come in by phone, text, email and social media, and nobody sees all of them.",
    links: [
      { href: guidePages.enquiries.path, label: "Put enquiries in one place" },
      { href: calculatorPages.missed.path, label: "Estimate what it costs" },
    ],
  },
  {
    title: "Quotes go out and nothing comes back.",
    cause: "Most owners mean to follow up and then get busy. Customers get busy too.",
    links: [{ href: guidePages.quotes.path, label: "Use a simple follow-up routine" }],
  },
  {
    title: "Booking one visit takes six messages.",
    cause: "You're the only one who can see your calendar, so every time has to go through you.",
    links: [
      { href: guidePages.booking.path, label: "Set up a booking page yourself" },
      { href: servicePages.booking.path, label: "Have it set up" },
    ],
  },
  {
    title: "Evenings disappear into paperwork.",
    cause: "The same name and address get typed into a message, a quote, a calendar and an invoice.",
    links: [{ href: calculatorPages.admin.path, label: "Work out the cost first" }],
  },
  {
    title: "The website is out of date, and nobody can change it.",
    cause: "The person who built it is gone, or every small change costs extra.",
    links: [{ href: servicePages.websites.path, label: "Websites with upkeep included" }],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-white text-center px-6 pt-10 md:pt-14 pb-16">
        <Breadcrumbs trail={[solutionsHub]} center />
        <h1 className="display text-[48px] sm:text-[64px] md:text-[88px] mt-10 md:mt-14 max-w-[1024px] mx-auto">Start with the problem.</h1>
        <p className="subhead text-[19px] md:text-[24px] mt-5 text-ink-2 max-w-[720px] mx-auto">
          You don&apos;t need to know which software you want. Find the thing that keeps going wrong, and start there.
        </p>
      </section>

      <section className="tile tile-snow px-6 py-24 md:py-32">
        <SectionTitle title="What keeps going wrong?" />
        <ul className="mt-12 max-w-[1024px] mx-auto">
          {problems.map((p) => (
            <li key={p.title} className="border-t border-line py-7 grid gap-x-12 gap-y-4 md:grid-cols-[1.6fr_1fr]">
              <div>
                <h3 className="text-[21px] md:text-[24px] font-semibold tracking-[-0.015em]">{p.title}</h3>
                <p className="text-[17px] text-ink-2 mt-2 leading-[1.45] max-w-[560px]">{p.cause}</p>
              </div>
              <ul className="space-y-2 md:pt-1">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <ChevLink href={l.href}>{l.label}</ChevLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white px-6 py-24 md:py-32">
        <SectionTitle title="Find your trade." lead="The same problems look different from a job site, a client's kitchen and a service bay." />
        <div className="mt-12 max-w-[760px] mx-auto">
          <PageLinks pages={Object.values(solutionPages)} />
          <p className="text-[15px] text-ink-2 mt-6">Another kind of service business? Most of this will still apply to you.</p>
        </div>
      </section>

      <Closing
        title="Not sure which one it is?"
        text="Answer nine questions and see up to three things worth fixing first. You don't have to give your email."
        primary={{ href: "/assessment", label: "Take the free assessment" }}
        secondary={{ href: "/contact?service=not-sure", label: "Get in touch" }}
      />
    </>
  );
}
