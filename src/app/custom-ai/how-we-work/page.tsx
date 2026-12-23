import { CONSULT, ConsultClosing, Journey, PageHero, Questions, Safeguards, Section } from "@/components/ai";
import { CheckList } from "@/components/marketing";
import { ScopeSheet } from "@/components/Sheet";
import { ChevLink, Pill } from "@/components/ui";
import { answers } from "@/data/custom-ai";
import { calculatorPages, howWeWork, softwarePage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How a Contractor Automation Project Works | CapitalSites",
  description:
    "A free call, a written scope, a build you can try early, testing with you and support: five steps, with your approval before anything goes live.",
  path: howWeWork.path,
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        trail={[howWeWork]}
        title="Five steps. Nothing gets built until you say yes."
        aside={<ScopeSheet />}
        lead="You approve the scope before we build and the results before it goes live. The first call is free."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
      </PageHero>

      <Section id="steps" tone="snow" title="From one office job to a working system.">
        <Journey detailed />
      </Section>

      <Section id="prepare" title="Before the first call.">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="text-[21px] font-semibold tracking-[-0.015em] mb-5">Useful to think about</h3>
            <CheckList
              items={[
                "One office job that takes too much time, and how often it comes up",
                "Who does it today, and where it goes wrong",
                "Which programs, inboxes and spreadsheets it touches",
                "Who would check the result",
              ]}
            />
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <ChevLink href={calculatorPages.admin.path}>Work out what the job costs you</ChevLink>
              <ChevLink href={softwarePage.path}>What to check in your software</ChevLink>
            </p>
          </div>
          <div>
            <h3 className="text-[21px] font-semibold tracking-[-0.015em]">Please don&apos;t send</h3>
            <p className="mt-4 text-[17px] leading-[1.55] text-ink-2">
              Passwords, customer lists, contracts or real job records. We don&apos;t need them to give you an answer, and our
              enquiry form isn&apos;t the place for them. If a project needs access or samples, we agree a safe way to share them
              first.
            </p>
          </div>
        </div>
      </Section>

      <Section id="safeguards" tone="black" title="Rules we build in." lead="This is how we work on each project. These aren't certifications, and we don't claim any.">
        <Safeguards />
      </Section>

      <Questions items={answers("consultation", "discovery", "time", "who")} />
      <ConsultClosing title="Start with the free call." text="No preparation needed. Tell us which job takes too long, and we'll take it from there." />
    </>
  );
}
