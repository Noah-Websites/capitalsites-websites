import { CONSULT, ConsultClosing, PageHero, Questions, Section, Stage } from "@/components/ai";
import Sheet from "@/components/Sheet";
import NotesPicture from "@/components/NotesPicture";
import { ServiceSchema } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { answers, workflows } from "@/data/custom-ai";
import { contractorGuides, customAiHub, hvacPage, softwarePage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const description =
  "Office automation for HVAC service and maintenance companies: draft visit summaries, quote lists, bill totals and warranty dates. Your team approves.";
export const metadata = pageMeta({ title: "AI Automation for HVAC Companies | CapitalSites", description, path: hvacPage.path });

const notes = workflows.find((w) => w.id === "service-notes")!;

/** One job, in the order it happens. Wording agreed with Marketing, which quotes it: change it there too. */
const visit = [
  { when: "The request arrives", now: "Someone reads the email and types the details into a job.", could: "A draft job record. If a detail you always need is missing, a drafted question to go with it.", decides: "The office checks the record and sends the question." },
  { when: "The technician finishes", now: "Short notes, written in a cold driveway, need to make sense to a homeowner.", could: "A draft summary written by custom AI from the typed notes, using only what they say.", decides: "Someone reads it before the customer does." },
  { when: "A part should be replaced", now: "The recommendation sits in the notes until somebody remembers it.", could: "A list of recommended work, found in typed notes by custom AI.", decides: "You check the list against your notes and quotes." },
  { when: "The supplier's bill comes in", now: "It gets paid if it looks about right.", could: "A flag when the total on a bill is higher than the total on the order. Tax or freight can explain it.", decides: "Someone who knows the job accepts it or asks." },
  { when: "Equipment is under warranty", now: "Registrations and claims wait for a quiet day.", could: "A list of installations to register, and a list of replaced parts with no claim.", decides: "Your team registers and files. The list doesn't file a claim or decide anything." },
  { when: "The next season gets closer", now: "Maintenance customers are in a list, and visits are in a calendar.", could: "A list of maintenance visits that are behind or not booked, from a spreadsheet. No AI needed, and some software already does it.", decides: "You choose who to contact, and when." },
];

export default function HvacPage() {
  return (
    <>
      <ServiceSchema name="HVAC office automation" description={description} path={hvacPage.path} serviceType="HVAC office automation" />
      <PageHero
        trail={[hvacPage]}
        title="AI automation for HVAC companies, after the truck leaves."
        aside={
          <figure>
            <Sheet title={notes.sheet.title} waiting={notes.sheet.waiting}>
              <p>{notes.sheet.text}</p>
            </Sheet>
            <figcaption className="mt-4 text-[15px] leading-[1.45] text-ink-2">Made-up example, drafted from a technician&apos;s typed notes.</figcaption>
          </figure>
        }
        lead="The visit takes an hour. The notes, parts, bills and warranty dates can follow it around the office for weeks. We build custom automation for that part, for service and maintenance companies."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href="#example">See an example</ChevLink>
      </PageHero>
      <Section id="visit" tone="snow" title="Follow one job through the office." lead="How it may go today, what a system could prepare, and who still decides. You'd start with one of these, not all six.">
        <ol>
          {visit.map((v, i) => (
            <li key={v.when} className="border-t border-line py-8 grid gap-x-10 gap-y-4 lg:grid-cols-[48px_1fr_1.1fr_1.1fr]">
              <span className="font-[family-name:var(--font-display)] text-[24px] font-bold tabular" aria-hidden>{i + 1}</span>
              <div>
                <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{v.when}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-ink-2">{v.now}</p>
              </div>
              <p className="text-[17px] leading-[1.5]">
                <strong className="block font-semibold">Could be prepared</strong>
                {v.could}
              </p>
              <p className="text-[17px] leading-[1.5]">
                <strong className="block font-semibold">A person decides</strong>
                {v.decides}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Stage title="From driveway notes to a draft you can send." lead="A made-up maintenance visit, and a warranty date that needs no AI at all." show={["service-notes", "warranty-dates"]} />

      <section className="bg-white" aria-labelledby="checked">
        <div className="wrap pt-20 md:pt-28 pb-10 md:pb-14">
          <h2 id="checked" className="h-sec max-w-[820px]">A draft can miss something. So a person reads it.</h2>
        </div>
        <NotesPicture />
      </section>

      <Section id="licensed" title="Your licensed people make every technical call.">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 text-[19px] leading-[1.55]">
          <p>
            Diagnosis, gas, refrigerant and electrical work, and anything about safety, stay with your licensed and certified
            technicians. So do the records and sign-offs that go with that work.
          </p>
          <p className="text-ink-2">
            A no-heat call or a safety concern goes straight to a person. We don&apos;t build systems that judge how urgent it is,
            tell a homeowner what to do or decide whether equipment can run.
          </p>
        </div>
      </Section>

      <Section id="software" tone="snow" title="Already paying for HVAC software?" lead="Good. It may do some of this already.">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 text-[19px] leading-[1.55]">
          <p>
            Reminders, follow-ups, maintenance plans and even answering calls are now part of the bigger contractor programs,
            sometimes on a higher plan, according to{" "}
            <a href={contractorGuides.software.path} className="underline underline-offset-3 hover:text-red">their own pages on December 23, 2026</a>. If yours covers the job, switching it on will usually beat a custom build.
          </p>
          <p className="text-ink-2">
            What&apos;s left is usually specific to you: a manufacturer&apos;s form, a supplier who bills in an odd way, a report nobody
            else needs. That&apos;s where custom work can make sense.
          </p>
        </div>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <ChevLink href={contractorGuides.software.path}>Software or custom automation?</ChevLink>
          <ChevLink href={softwarePage.path}>How we work around your software</ChevLink>
        </p>
      </Section>

      <Section id="first" title="Which job should go first?">
        <p className="max-w-[760px] text-[19px] leading-[1.55]">
          Pick the one that comes up every week, follows the same steps and ends in something a person can check in a minute. It&apos;s
          rarely the most impressive one. Our guide walks you through the choice, and you can do it without us.
        </p>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <ChevLink href={contractorGuides.choose.path}>How to choose the first job</ChevLink>
          <ChevLink href={customAiHub.path}>All six jobs we could take on</ChevLink>
        </p>
      </Section>

      <Questions title="Questions an HVAC owner should ask." items={answers("technical", "connect", "customers", "cost")} />
      <ConsultClosing title="Tell us about last week's paperwork." text="Which part of it would you gladly hand over? The first call is free and takes 20 to 30 minutes." />
    </>
  );
}
