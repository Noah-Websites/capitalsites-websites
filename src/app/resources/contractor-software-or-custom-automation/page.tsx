import type { ReactNode } from "react";
import { CONSULT } from "@/components/ai";
import { Guide, H, Ol, Out, P, Ul } from "@/components/Guide";
import { calculatorPages, contractorGuides, hvacPage, softwarePage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const page = contractorGuides.software;
const description =
  "What Jobber, Housecall Pro and ServiceTitan say they already automate, with links to their own pages, and when custom automation makes sense instead.";
export const metadata = pageMeta({ title: "Contractor Software or Custom Automation? | CapitalSites", description, path: page.path });

/** Read on the vendors' own pages on December 23, 2026. Nothing was tried in an account. Recheck when this guide is updated. */
const features: { name: string; rows: [string, ReactNode][] }[] = [
  {
    name: "Appointment reminders",
    rows: [
      ["Jobber", <>Emails and texts, on the <Out href="https://help.getjobber.com/hc/en-us/articles/9335574672151-Emails-and-Text-Messages-Settings">Connect plan and higher</Out>.</>],
      ["Housecall Pro", <>Text reminders, <Out href="https://help.housecallpro.com/en/articles/8688152-setting-up-sms-job-reminders">off until you turn them on</Out>.</>],
      ["ServiceTitan", <>Email and text, among its <Out href="https://www.servicetitan.com/blog/core-automations-to-implement">core automations</Out>.</>],
    ],
  },
  {
    name: "Following up on quotes and invoices",
    rows: [
      ["Jobber", <><Out href="https://help.getjobber.com/en/articles/automations/">Two follow-ups for each</Out>, on the Connect plan and higher.</>],
      ["Housecall Pro", <>Invoice reminders are listed from the <Out href="https://www.housecallpro.com/pricing/">first plan</Out>. Quotes go through <Out href="https://help.housecallpro.com/en/articles/6185127-getting-started-with-pipeline">Pipeline</Out>, a paid add-on.</>],
      ["ServiceTitan", <>Automatic balance reminders need <Out href="https://help.servicetitan.com/roofing/docs/what-is-the-best-way-to-automatically-send-out-reminders-for-outstanding-balance">Marketing Pro</Out>, a paid add-on.</>],
    ],
  },
  {
    name: "Maintenance plans",
    rows: [
      ["Jobber", <>Recurring jobs. The <Out href="https://getjobber.com/academy/hvac/hvac-service-contract/">page we read</Out> doesn&apos;t describe automatic renewals.</>],
      ["Housecall Pro", <>Service plans, listed on the <Out href="https://www.housecallpro.com/pricing/">highest plan</Out>.</>],
      ["ServiceTitan", <><Out href="https://help.servicetitan.com/docs/memberships">Memberships</Out> with recurring visits, billing and renewals.</>],
    ],
  },
  {
    name: "Answering calls and messages with AI",
    rows: [
      ["Jobber", <><Out href="https://help.getjobber.com/en/articles/receptionistpowered-by-jobber-ai/">Receptionist</Out>, included in its top plan or as an add-on. Canada is covered.</>],
      ["Housecall Pro", <>AI team members on all plans, and <Out href="https://www.housecallpro.com/features/ai-team/">call answering for a fee</Out>. Its page doesn&apos;t say whether that covers Canada.</>],
      ["ServiceTitan", <><Out href="https://www.servicetitan.com/features/pro">AI virtual agents</Out>. We couldn&apos;t confirm that they&apos;re sold in Canada.</>],
    ],
  },
  {
    name: "Supplier bills",
    rows: [
      ["Jobber", <><Out href="https://help.getjobber.com/en/articles/supplier-invoice-scanning/">Reads bills and matches them to jobs</Out>, on its Plus plan. The add-on for other plans is only for the US.</>],
      ["Housecall Pro", <>Its Bill Pay feature is <Out href="https://help.housecallpro.com/en/articles/16965437-bill-pay-is-retiring-what-you-need-to-do-before-december-31-2026">being retired</Out> at the end of 2026.</>],
      ["ServiceTitan", <><Out href="https://help.servicetitan.com/commercial/docs/find-vendor-bill-discrepancies-with-3-way-matching">Compares bill, order and receipt</Out>, in its commercial version.</>],
    ],
  },
];

export default function SoftwareGuide() {
  return (
    <Guide
      page={page}
      description={description}
      lead="If your software already does it, use that. We build custom automation, and we'd still give you the same advice. Here's how to tell the two apart."
      related={[contractorGuides.choose, softwarePage, calculatorPages.admin, hvacPage]}
      closing={{
        title: "Not sure which one you need?",
        text: "Tell us the job and the software you use. The first call is free, and “use the setting you already have” is a possible answer.",
        primary: CONSULT,
      }}
    >
      <H>The short answer</H>
      <Ul
        items={[
          <><strong>Choose the software feature</strong> for work every contractor does the same way: booking, reminders, follow-ups, invoices.</>,
          <><strong>Consider custom automation</strong> for work that&apos;s particular to your company, or that sits between two programs that don&apos;t talk to each other.</>,
          <><strong>Choose neither</strong> if the job takes less than an hour a week, or nobody agrees on how it should be done.</>,
        ]}
      />

      <H>What three large programs say they do</H>
      <P>
        We read each company&apos;s own pages on December 23, 2026. We didn&apos;t test the features in an account, and we aren&apos;t a
        partner of any of these companies. Plans and add-ons change, so follow the link and ask about your own plan.
      </P>
      {features.map((f) => (
        <section key={f.name} className="mt-9">
          <h3 className="text-[19px] md:text-[21px] font-semibold tracking-[-0.015em]">{f.name}</h3>
          <dl className="mt-3 border-b border-line">
            {f.rows.map(([who, what]) => (
              <div key={who} className="border-t border-line py-3.5 grid gap-x-6 gap-y-1 sm:grid-cols-[140px_1fr]">
                <dt className="text-[17px] font-medium">{who}</dt>
                <dd className="text-[17px] leading-[1.55] text-ink-2">{what}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <P>
        Two more things to check. QuickBooks and Xero users can have <Out href="https://help.dext.com/en/articles/416706">Dext compare
        bill totals with order totals</Out>. And smaller contractor programs, some of them Canadian, may cover the same ground.
      </P>

      <H>Four questions for your software company</H>
      <Ol
        items={[
          "Which of these features are in the plan I pay for now?",
          "Does this feature work in Canada, and with the Canadian version of my accounting software?",
          "Can I export my jobs, customers and bills to a file whenever I want?",
          "Can another program connect to my account? On which plans, and with what limits?",
        ]}
      />
      <P>The last two decide whether anything can be built around your software later. Ask before you sign, not after.</P>

      <H>When custom work earns its place</H>
      <Ul
        items={[
          "The same details are typed into two programs, and neither company offers a connection.",
          "A manufacturer, supplier or property manager wants information in their own format.",
          "You've used the built-in feature for a while and can say exactly what it misses.",
          "The job costs you more in a year than building and running a small system would.",
        ]}
      />

      <H>What custom work costs you besides money</H>
      <P>
        Someone has to look after it. Programs change, connections break, and a small system won&apos;t have a support line with a
        hundred people behind it. Before you agree to anything, ours included, ask who fixes it, how fast, and what your office
        does on the day it stops.
      </P>
    </Guide>
  );
}
