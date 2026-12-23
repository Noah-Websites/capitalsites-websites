import { CONSULT, ConsultClosing, entryRows, GoRows, PageHero, Section } from "@/components/ai";
import { PageLinks } from "@/components/marketing";
import { Pill } from "@/components/ui";
import { calculatorPages, contractorGuides, guidePages, resourcesHub } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Guides and Calculators for Contractors | CapitalSites",
  description:
    "Free guides and calculators for contractors: choose what to automate, see what contractor software already does, and work out what office work costs you.",
  path: resourcesHub.path,
});

const calculators = [
  { page: calculatorPages.admin, title: "What does your admin cost?", text: "Add up the hours that go into messages, scheduling, quotes and paperwork." },
  { page: calculatorPages.missed, title: "What do missed calls cost?", text: "Use your own numbers to estimate the work you lose when nobody replies in time." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero flush trail={[resourcesHub]} title="Fix it yourself first." lead="Guides and calculators for contractors and small service businesses. Free, and you don't have to sign up." />

      <Section id="contractors" title="Before you automate anything.">
        <GoRows items={entryRows(Object.values(contractorGuides))} />
      </Section>

      <Section id="calculators" tone="snow" title="Put a number on it.">
        <div className="grid gap-4 md:grid-cols-2">
          {calculators.map((c) => (
            <div key={c.page.path} className="bg-white rounded-[10px] p-7 md:p-10 flex flex-col items-start">
              <h3 className="go-title">{c.title}</h3>
              <p className="text-[17px] text-ink-2 mt-3 mb-8 leading-[1.5] max-w-[440px]">{c.text}</p>
              <div className="mt-auto">
                <Pill href={c.page.path} variant="ghost">
                  Open the calculator
                </Pill>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="everyday" title="Everyday fixes." lead="Short, practical and written for people who have a job to get back to.">
        <PageLinks pages={Object.values(guidePages)} />
      </Section>

      <ConsultClosing title="Found something worth automating?" text="Tell us about it. The first call is free, and we'll say so if you can do it without us." cta={CONSULT} secondary={{ href: "/assessment", label: "Take the free assessment" }} />
    </>
  );
}
