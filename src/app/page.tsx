import Link from "next/link";
import { Arrow, CONSULT, ConsultClosing, GoRows, Section, Stage } from "@/components/ai";
import OfficeCost from "@/components/OfficeCost";
import JobSheets from "@/components/JobSheets";
import { ScopeSheet } from "@/components/Sheet";
import { ChevLink, Pill } from "@/components/ui";
import { workflows } from "@/data/custom-ai";
import { calculatorPages, contractorGuides, customAiHub, howWeWork, hvacPage, softwarePage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Automation for Canadian Contractors | CapitalSites",
  description:
    "Custom automation for Canadian contractors: job notes, supplier bills and customer requests prepared for you, with your team approving the result.",
  path: "/",
});

/** How this differs from buying software. In the order an owner should consider them. */
const choices = [
  { title: "First, the software you have", text: "Booking, reminders, quotes and invoices are probably in it already. If a setting solves your problem, we'll tell you, and you won't need us." },
  { title: "Then, the gap it leaves", text: "Every office has a job that no program does the way you do it. That job is what we'd build for, and nothing more." },
  { title: "And always, a person", text: "The system prepares and compares. Someone you name decides. You try it on test examples before it sees a real customer." },
];

export default function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="wrap pt-12 pb-10">
          <h1 className="h-hero max-w-[1080px] text-[clamp(2.5rem,6vw,4.75rem)]!">AI automation for contractors, one office job at a time.</h1>
          <div className="mt-7 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="lead max-w-[640px]">
              Rewriting job notes. Comparing supplier bills with orders. Typing the same address twice. CapitalSites builds custom
              automation for Canadian contractors, whatever your trade. It does the repetitive part and leaves the decision to you.
            </p>
            <div className="flex flex-wrap gap-3">
              <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
              <Pill href={customAiHub.path} variant="ghost">
                What we can automate
              </Pill>
            </div>
          </div>
        </div>
        <JobSheets />
      </section>

      <Section id="jobs" title="Does this happen in your office?" lead="Six jobs we could take on for a contractor. Start with the one that annoys you most.">
        <ul className="border-b border-line">
          {workflows.map((w) => (
            <li key={w.id}>
              <Link href={`${customAiHub.path}#${w.id}`} className="go md:grid-cols-[1.25fr_1fr_auto]! md:gap-x-12!">
                <h3 className="go-title text-[1.375rem]! md:text-[1.625rem]!">{w.question}</h3>
                <p className="col-start-1 md:col-start-auto text-[17px] leading-[1.45] text-ink-2">{w.name}</p>
                <span className="row-start-1 col-start-2 md:row-start-auto md:col-start-auto">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Stage title="See one job go through." lead="Made-up examples from a plumber, a heating company and a deck builder. You make the last decision." show={["supplier-bill", "service-notes", "service-request"]} />

      <Section id="different" title="We check your software before we build anything." lead="Generic AI tools come ready-made, and your office has to fit around them. We start with how your office works now.">
        <ol className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {choices.map((c) => (
            <li key={c.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{c.title}</h3>
              <p className="mt-2 text-[17px] leading-[1.5] text-ink-2">{c.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <ChevLink href={softwarePage.path}>Working around your software</ChevLink>
          <ChevLink href={contractorGuides.software.path}>What contractor software already does</ChevLink>
        </p>
      </Section>

      <section className="bg-snow" aria-labelledby="worth">
        <div className="wrap py-20 md:py-28 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 id="worth" className="h-sec">What does the job cost you now?</h2>
            <p className="lead mt-4 max-w-[520px]">
              Repeated office work is easy to overlook because nobody sends a bill for it. Put a number on one job, then compare
              any quote with it, ours included.
            </p>
            <p className="mt-6">
              <ChevLink href={calculatorPages.admin.path}>Do the full sum, with a payback time</ChevLink>
            </p>
          </div>
          <OfficeCost />
        </div>
      </section>

      <section className="bg-white" aria-labelledby="scope">
        <div className="wrap pt-20 md:pt-28 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 id="scope" className="h-sec">Read the rules before you agree to anything.</h2>
            <p className="lead mt-4 max-w-[520px]">
              AI makes mistakes, so the limits come first. If the free call shows a fit, you get a page like this one and a quote. Nothing
              gets built until you say yes, and nothing goes live until you&apos;ve tested it.
            </p>
            <p className="mt-6">
              <ChevLink href={howWeWork.path}>How a project works</ChevLink>
            </p>
          </div>
          <ScopeSheet />
        </div>
      </section>

      <section className="bg-white" aria-labelledby="start">
        <div className="wrap py-20 md:py-28 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="start" className="h-sec">New company, and honest about it.</h2>
            <p className="lead mt-4">
              I&apos;m Noah. I started CapitalSites and build each project myself. We have no contractor stories to show yet, so
              you try yours on test examples before it touches real work, and you decide on what you see.
            </p>
            <p className="mt-6">
              <ChevLink href="/about">About CapitalSites</ChevLink>
            </p>
          </div>
          <GoRows
            items={[
              { title: "Any trade", text: "Renovation, roofing, electrical, plumbing, landscaping: start with the office job, not the trade.", href: `${customAiHub.path}#trades` },
              { title: "HVAC service and maintenance", text: "One job followed through the office, from the first request to the warranty date.", href: hvacPage.path },
              { title: "Not sure what to automate?", text: contractorGuides.choose.blurb, href: contractorGuides.choose.path },
            ]}
          />
        </div>
      </section>

      <ConsultClosing title="Which job would you hand over?" text="Tell us in a few sentences. The first call is free, takes 20 to 30 minutes and doesn't commit you to anything." secondary={{ href: "/faq", label: "Read the questions" }} />
    </>
  );
}
