import { CONSULT, ConsultClosing, Journey, PageHero, Safeguards, Section, StaysWithPeople } from "@/components/ai";
import { CheckList } from "@/components/marketing";
import { Pill } from "@/components/ui";
import { customAiHub, howWeWork } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How a Custom AI Project Works | CapitalSites",
  description:
    "Consultation, written scope, build, testing and support: what happens in a CapitalSites AI project, how your data is handled and what to prepare.",
  path: howWeWork.path,
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        trail={[customAiHub, howWeWork]}
        title="No surprises between the first call and launch."
        lead="Every project follows the same five steps. You approve the scope before we build and the results before it goes live."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
      </PageHero>

      <Section id="steps" tone="snow" title="The five steps.">
        <Journey detailed />
      </Section>

      <Section id="safeguards" tone="black" title="Safeguards we build in." lead="These are how we work on each project. They aren't certifications, and we don't claim any.">
        <Safeguards />
      </Section>

      <Section id="prepare" title="Before the first call.">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="text-[21px] font-semibold tracking-[-0.015em] mb-5">Useful to think about</h3>
            <CheckList
              items={[
                "One job that takes too much time, and how often it comes up",
                "Who does it today, and where it goes wrong",
                "The software it touches",
                "What a good result looks like, and who would approve it",
              ]}
            />
          </div>
          <div>
            <h3 className="text-[21px] font-semibold tracking-[-0.015em]">Please don&apos;t send</h3>
            <p className="mt-4 text-[17px] leading-[1.55] text-ink-2">
              Passwords, customer lists, contracts or other confidential documents. We don&apos;t need them to give you an
              answer, and our enquiry form isn&apos;t the place for them. If a project needs access or samples, we agree a safe
              way to share them first.
            </p>
          </div>
        </div>
      </Section>

      <Section id="limits" tone="snow" title="What stays with people." lead="We don't build AI that does these things. We may be able to help with the admin around them, once we've checked the data and the risks.">
        <StaysWithPeople />
      </Section>

      <ConsultClosing title="Start with a conversation." text="No preparation needed. Tell us what's taking too long, and we'll take it from there." />
    </>
  );
}
