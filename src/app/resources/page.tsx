import { Breadcrumbs, Closing, PageLinks, SectionTitle } from "@/components/marketing";
import { Pill } from "@/components/ui";
import { assessmentPage, calculatorPages, guidePages, resourcesHub, solutionPages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Small Business Guides & Calculators | CapitalSites",
  description:
    "Free guides and calculators for small service businesses: fix a contact form, stop missing enquiries, follow up on quotes and work out what admin costs.",
  path: resourcesHub.path,
});

const calculators = [
  { page: calculatorPages.admin, title: "What does your admin cost?", text: "Add up the hours that go into messages, scheduling, quotes and paperwork." },
  { page: calculatorPages.missed, title: "What do missed calls cost?", text: "Use your own numbers to estimate the work you lose when nobody replies in time." },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="wrap pt-8 md:pt-10 pb-16">
        <Breadcrumbs trail={[resourcesHub]} />
        <h1 className="h-page mt-10 md:mt-14">Fix it yourself first.</h1>
        <p className="lead mt-6 max-w-[680px]">
          Guides and calculators for small service businesses. Free, and you don&apos;t have to sign up.
        </p>
      </section>

      <section className="bg-white px-3 pb-3" aria-label="Calculators">
        <div className="grid gap-3 md:grid-cols-2">
          {calculators.map((c) => (
            <div key={c.page.path} className="tile-snow card-tile px-7 sm:px-10 py-12 flex flex-col items-start">
              <h2 className="headline text-[36px] md:text-[48px]">{c.title}</h2>
              <p className="text-[17px] md:text-[19px] text-ink-2 mt-4 mb-8 leading-[1.45] max-w-[440px]">{c.text}</p>
              <div className="mt-auto">
                <Pill href={c.page.path} variant="ghost">
                  Open the calculator
                </Pill>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-24 md:py-32">
        <SectionTitle title="Guides." lead="Short, practical and written for people who have a job to get back to." />
        <div className="mt-12 max-w-[1120px] mx-auto">
          <PageLinks pages={Object.values(guidePages)} />
        </div>
      </section>

      <section className="tile tile-snow px-6 py-24 md:py-32">
        <div className="max-w-[1120px] mx-auto">
          <h2 className="h-sec">By trade.</h2>
          <div className="mt-8">
            <PageLinks pages={Object.values(solutionPages)} />
          </div>
        </div>
      </section>

      <Closing
        title="Don't know where to start?"
        text="Nine questions, and up to three suggestions on the spot."
        primary={{ href: assessmentPage.path, label: "Take the free assessment" }}
        secondary={{ href: "/contact?service=not-sure", label: "Get in touch" }}
      />
    </>
  );
}
