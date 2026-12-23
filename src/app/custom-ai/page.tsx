import { CONSULT, ConsultClosing, PageHero, Questions, Section, Stage, StaysWithPeople } from "@/components/ai";
import { ServiceSchema } from "@/components/marketing";
import Sheet, { SheetRows } from "@/components/Sheet";
import { ChevLink, Pill } from "@/components/ui";
import { answers, workflows } from "@/data/custom-ai";
import { calculatorPages, contractorGuides, customAiHub, howWeWork, hvacPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const description =
  "Contractor workflow automation for six office jobs: service notes, quote lists, requests, supplier bills, warranty dates and maintenance visits.";
export const metadata = pageMeta({ title: "Contractor Workflow Automation: Six Jobs | CapitalSites", description, path: customAiHub.path });

export default function WhatWeAutomatePage() {
  return (
    <>
      <ServiceSchema name="Custom automation for contractors" description={description} path={customAiHub.path} serviceType="Contractor workflow automation" />
      <PageHero
        trail={[customAiHub]}
        title="Six office jobs we could take on."
        lead="None of these is a product you install. Each one would be built around how your company does the job today, then tested with you before it's used."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href="#example">See an example</ChevLink>
      </PageHero>

      <Section id="jobs" tone="snow" title="The jobs, and what you'd get." lead="The sheets show made-up results. The red line on each one says what a person still has to decide.">
        <ul className="border-b border-line">
          {workflows.map((w) => (
            <li key={w.id} id={w.id} className="border-t border-line py-12 md:py-16 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_420px] lg:items-center">
              <div>
                <h3 className="go-title">{w.name}</h3>
                <p className="mt-4 text-[19px] leading-[1.5]">{w.could}</p>
                <p className="mt-3 text-[17px] leading-[1.5] text-ink-2">{w.person}</p>
                <p className="mt-4 text-[15px] font-semibold">{w.kind}</p>
              </div>
              <Sheet title={w.sheet.title} waiting={w.sheet.waiting}>
                {w.sheet.text ? <p>{w.sheet.text}</p> : <SheetRows rows={w.sheet.rows!} />}
              </Sheet>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[680px] text-[17px] leading-[1.55]">
          Your job isn&apos;t here? If it repeats, follows steps you could explain to a new employee and ends in something a person
          can check, it&apos;s worth asking about.
        </p>
      </Section>

      <Stage title="One supplier bill, one email." lead="The first is mostly arithmetic. The second needs AI, because someone wrote it in their own words." show={["supplier-bill", "service-request"]} />

      <Section id="fit" title="When it's worth it, and when it isn't.">
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          <div className="border-t-2 border-ink pt-5">
            <h3 className="text-[21px] font-semibold tracking-[-0.015em]">Worth a conversation</h3>
            <ul className="mt-4 list-disc pl-5 space-y-2.5 text-[17px] leading-[1.5]">
              <li>The same job comes up every week, and takes hours in total.</li>
              <li>The information already exists in typed notes, emails, files or a program.</li>
              <li>Someone can tell a good result from a bad one in a minute.</li>
            </ul>
          </div>
          <div className="border-t-2 border-ink pt-5">
            <h3 className="text-[21px] font-semibold tracking-[-0.015em]">Leave it for now</h3>
            <ul className="mt-4 list-disc pl-5 space-y-2.5 text-[17px] leading-[1.5]">
              <li>Your current software has a setting for it.</li>
              <li>It takes less than an hour a week.</li>
              <li>The notes are handwritten, or everyone does the job differently.</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <ChevLink href={contractorGuides.hvac.path}>How to choose the first job</ChevLink>
          <ChevLink href={calculatorPages.admin.path}>Work out what it costs you now</ChevLink>
        </p>
      </Section>

      <Section id="trades" tone="snow" title="HVAC first. Plumbing and electrical welcome.">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 text-[19px] leading-[1.55]">
          <p>
            We&apos;re starting with HVAC service and maintenance companies, because one visit there leads to so much paperwork:
            notes, recommended parts, warranty dates and next season&apos;s maintenance.{" "}
            <ChevLink href={hvacPage.path}>HVAC automation</ChevLink>
          </p>
          <p className="text-ink-2">
            Plumbing and electrical service companies often have the same kinds of office work: technicians&apos; notes, supplier
            bills and emailed requests. We haven&apos;t specialized in those trades, so we&apos;d ask more questions on the first call.
          </p>
        </div>
      </Section>

      <Section id="limits" title="What stays with people." lead="We don't build systems that do these things. We may be able to help with the paperwork around them, once we've checked the information and the risks.">
        <StaysWithPeople />
        <p className="mt-10">
          <ChevLink href={howWeWork.path}>How a project works, step by step</ChevLink>
        </p>
      </Section>

      <Questions items={answers("cost", "product", "wrong", "time")} />
      <ConsultClosing title="Bring us one job." text="Tell us what it is, who does it and how often. That's enough for a first call." />
    </>
  );
}
