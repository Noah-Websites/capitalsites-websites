import { CONSULT, ConsultClosing, PageHero, Questions, Section } from "@/components/ai";
import Sheet, { SheetRows } from "@/components/Sheet";
import { ChevLink, Pill } from "@/components/ui";
import { answers } from "@/data/custom-ai";
import { contractorGuides, softwarePage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Automation Around Your Contractor Software | CapitalSites",
  description:
    "Keep Jobber, Housecall Pro, ServiceTitan or QuickBooks. We look at what your software already does, then check what's possible before we quote.",
  path: softwarePage.path,
});

const steps = [
  { title: "Is it already in there?", text: "We go through the job with you and look for a setting, a report or an add-on that does it. If there is one, that's our advice, and the project ends there." },
  { title: "Does the program let others in?", text: "Some programs have an official way to connect, sometimes only on certain plans and with rules about what's allowed. We read those rules before we quote." },
  { title: "Would a file be enough?", text: "Many programs can export a list or a report. A file someone saves once a week is less elegant than a live connection, and it's often cheaper and easier to trust." },
  { title: "What happens when it stops?", text: "Connections break when software changes. The scope says who gets an alert, what keeps working without it and who fixes it." },
];

const signs = [
  { q: "Is a customer's address typed into more than one program?", a: "Note which programs, and which one is right when they disagree." },
  { q: "Does a report mean exporting two files and joining them?", a: "Note the files, who joins them and what the result is used for." },
  { q: "Is there a spreadsheet everybody depends on?", a: "It usually marks the gap your software leaves. Bring that one to the call." },
];

export default function SoftwarePage() {
  return (
    <>
      <PageHero
        trail={[softwarePage]}
        title="Keep the software you have."
        lead="Changing programs is expensive and hard on an office. We'd rather find the one job your software leaves behind, and build only for that."
        aside={
          <figure>
            <Sheet title="One customer, two programs" waiting="Which one is right?">
              <SheetRows rows={[["Job software", "18 Alder Street"], ["Accounting", "81 Alder Street"]]} />
            </Sheet>
            <figcaption className="mt-4 text-[15px] leading-[1.45] text-ink-2">Made-up example of the gap we look for.</figcaption>
          </figure>
        }
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href={contractorGuides.software.path}>What contractor software already does</ChevLink>
      </PageHero>

      <Section id="check" tone="snow" title="Four questions before we quote.">
        <ol className="border-b border-line">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line py-8 grid gap-x-10 gap-y-2 md:grid-cols-[48px_1fr_1.4fr]">
              <span className="font-[family-name:var(--font-display)] text-[24px] font-bold tabular" aria-hidden>{i + 1}</span>
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{s.title}</h3>
              <p className="text-[17px] leading-[1.55] text-ink-2 md:col-start-3">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="tested" title="What we can and can't claim today.">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 text-[19px] leading-[1.55]">
          <p>
            Contractors often use Jobber, Housecall Pro, ServiceTitan and QuickBooks. We aren&apos;t a partner of any of these
            companies, and we haven&apos;t tested a connection to their programs yet.
          </p>
          <p className="text-ink-2">
            So we won&apos;t tell you that something connects until we&apos;ve checked it for your program and your plan. If it needs
            testing first, that goes in the written scope. If it can&apos;t be done, we say so before you&apos;ve spent anything on a build.
          </p>
        </div>
      </Section>

      <Section id="signs" tone="snow" title="Where to look in your own office.">
        <dl className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {signs.map((s) => (
            <div key={s.q} className="border-t-2 border-ink pt-5">
              <dt className="text-[21px] font-semibold leading-[1.35] tracking-[-0.015em]">{s.q}</dt>
              <dd className="mt-3 text-[17px] leading-[1.5] text-ink-2">{s.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Questions items={answers("replace", "passwords", "phone")} />
      <ConsultClosing title="Which program holds your day together?" text="Tell us what you use and which job it doesn't do. We'll tell you whether there's something worth building." />
    </>
  );
}
