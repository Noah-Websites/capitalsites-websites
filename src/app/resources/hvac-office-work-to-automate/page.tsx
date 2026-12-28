import Link from "next/link";
import { CONSULT } from "@/components/ai";
import { Guide, H, H3, Message, Ol, Out, P, Ul } from "@/components/Guide";
import { calculatorPages, contractorGuides, guidePages, hvacPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = contractorGuides.choose;
const description =
  "Four questions to pick the first contractor office job to automate, a one-week tally you can copy, six jobs compared and a list of the ones to leave alone.";
export const metadata = pageMeta({ title: "Contractor Office Work Worth Automating | CapitalSites", description, path: page.path });

const jobs: { job: string; test: string; verdict: string }[] = [
  { job: "Turning job notes into a customer summary", test: "Repeats with every job. The notes must be typed, and someone has to read each draft.", verdict: "Good first job if notes are typed" },
  { job: "Collecting recommended work in one list", test: "Easy to check against the notes. Worth little if nobody then sends the quotes.", verdict: "Good first job if someone owns the list" },
  { job: "Comparing supplier bills with orders", test: "Simple arithmetic, but only if every order has a number and a total.", verdict: "Good, once orders are written down" },
  { job: "Tracking warranty registrations", test: "For trades that install equipment. Dates and a list. A shared spreadsheet may be enough for a small company.", verdict: "Try a spreadsheet first" },
  { job: "Finding maintenance customers without a visit", test: "A comparison of two lists. Several programs already do it.", verdict: "Check your software first" },
  { job: "Appointment and invoice reminders", test: "Common in contractor software.", verdict: "Don't build it, switch it on" },
];

export default function ChooseFirstJobGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="Most advice starts with the technology. Start with a tally sheet instead. In one week you'll know which job is worth it, and whether you need anyone's help."
      related={[contractorGuides.software, calculatorPages.admin, guidePages.enquiries, hvacPage]}
      closing={{
        title: "Found the job?",
        text: "Tell us what your week of notes showed. The first call is free, and we'll say so if a setting or a spreadsheet would do.",
        primary: CONSULT,
      }}
    >
      <H>Keep a tally for one week</H>
      <P>
        Put a sheet beside the phone, or a note on it. Every time someone does office work that follows a job, write one line. Don&apos;t
        try to be exact. You&apos;re looking for the job that keeps coming back.
      </P>
      <Message title="One line per task">
        [what it was] / [minutes] / [where the information came from] / [where it had to go] / [what was missing]
      </Message>
      <P>
        At the end of the week, group the lines and add up the minutes. The last column matters most. If the same detail is always
        missing, such as a serial number, fix that first. No system can fill in what nobody wrote down.
      </P>

      <H>Ask four questions about the biggest group</H>
      <Ol
        items={[
          <><strong>Does it repeat?</strong> Every week, in the same way. A task that&apos;s different each time is a poor candidate.</>,
          <><strong>Is the information already typed?</strong> Notes in an app or an email can be read. Handwriting and phone calls add errors before you&apos;ve started.</>,
          <><strong>Can a person check the result in a minute?</strong> If checking takes as long as doing it, you haven&apos;t gained anything.</>,
          <><strong>What happens if it&apos;s wrong?</strong> A clumsy sentence in a draft is fine. A wrong safety reading isn&apos;t. Choose a job where a mistake is cheap and gets caught.</>,
        ]}
      />
      <P>Four good answers make a good first project. With three, fix the weak one before you spend money.</P>

      <H>Six common jobs, compared</H>
      <P>This is our own judgement, not a survey. Your answers may differ, which is why the tally comes first.</P>
      <dl className="mt-6 border-b border-line">
        {jobs.map((j) => (
          <div key={j.job} className="border-t border-line py-5">
            <dt className="text-[17px] md:text-[19px] font-semibold">{j.job}</dt>
            <dd className="mt-1.5 text-[17px] leading-[1.55] text-ink-2">{j.test}</dd>
            <dd className="mt-1.5 text-[17px] font-medium">{j.verdict}</dd>
          </div>
        ))}
      </dl>
      <H3>An example of a deadline that&apos;s easy to miss</H3>
      <P>
        This one is from heating and cooling. Lennox asks for residential equipment to be{" "}
        <Out href="https://www.lennox.com/owners/register-and-review/product-registration">registered within 60 days of installation</Out>{" "}
        in existing homes. New homes and some places, including Quebec, have different rules. Other manufacturers have their own terms. If you install several brands, write each
        deadline down once, from the manufacturer&apos;s own page.
      </P>

      <H>What to leave alone</H>
      <Ul
        items={[
          "Diagnosis, structural, gas, refrigerant and electrical decisions, and the records your licensed people sign.",
          "Deciding whether a call is an emergency. A person should hear it.",
          "Final prices, and anything that pays money out.",
          "Messages to customers that nobody has read, at least until you've seen many good drafts in a row.",
        ]}
      />

      <H>Try it by hand before you build it</H>
      <P>
        Take ten finished jobs from last month. Do the task by hand the way you&apos;d want a system to do it, and write down your
        rules as you go. Remove names and addresses if you show them to anyone.
      </P>
      <Ul
        items={[
          "If you can't write the rules down, a new employee couldn't follow them either, and neither can software.",
          "If half the jobs are exceptions, narrow the task until most of them fit.",
          "Keep those ten examples. They're the test for whatever you buy or build.",
        ]}
      />

      <H>Then put a number on it</H>
      <P>
        Multiply the weekly hours by what an hour costs you. Our <Link href={calculatorPages.admin.path} className="underline underline-offset-3 hover:text-red">admin cost calculator</Link> does
        the sum and shows a payback time with your own numbers. If the job costs you less than the fix, keep doing it by hand. That&apos;s
        a good answer too.
      </P>
    </Guide>
  );
}
