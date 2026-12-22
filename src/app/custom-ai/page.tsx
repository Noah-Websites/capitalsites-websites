import { CONSULT, ConsultClosing, entryRows, GoRows, Journey, PageHero, Questions, Section, Stage, StaysWithPeople } from "@/components/ai";
import { ServiceSchema } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { capabilities } from "@/data/custom-ai";
import { customAiHub, howWeWork, industryEntries, problemEntries } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const description =
  "Custom AI agents, workflow automation, integrations and AI applications for Canadian businesses. Scoped, quoted and tested with you before launch.";
export const metadata = pageMeta({ title: "Custom AI Solutions for Canadian Business | CapitalSites", description, path: customAiHub.path });

const questions = [
  { q: "What does it cost?", a: "It depends on the job, so we don't publish a price. After a free consultation you get a written scope and a quote, including an estimate of the AI service's running costs. Nothing starts until you agree." },
  { q: "What happens in the consultation?", a: "It's a free call of 20 to 30 minutes. You tell us about the job, and we tell you whether AI fits and what we'd build first. We aim to answer your enquiry within two business days." },
  { q: "Is there ever a cost before the project starts?", a: "Sometimes. A complex project may need paid technical discovery before we can quote it properly. If yours does, we explain why and agree on the price in writing first." },
  { q: "How long does it take?", a: "We give you a schedule with the scope, once we know what's involved. We'd rather build one small thing that works than plan a large one." },
  { q: "Do we need to understand AI?", a: "No. You need to know how the job is done today and what a good result looks like. We handle the rest and explain it in plain words." },
  { q: "What if AI isn't the answer?", a: "Then we say so. Often a simple rule, a form or a feature in software you already pay for does the job." },
  { q: "Who will I be working with?", a: "Noah, who founded CapitalSites, plans and builds each project and stays your contact throughout." },
];

export default function CustomAiPage() {
  return (
    <>
      <ServiceSchema name="CapitalSites Custom AI Solutions" description={description} path={customAiHub.path} serviceType="Custom AI implementation" />
      <PageHero
        trail={[customAiHub]}
        title="AI built around one job in your business."
        lead="Pick the work that takes too much time. We build a system that does the repetitive part, fits the software you use and leaves the decisions to your team."
      >
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
        <ChevLink href="#example">See an example</ChevLink>
      </PageHero>

      <Section id="build" tone="snow" title="What we can build for you." lead="Each one starts from a problem, not from a tool.">
        <ul className="border-b border-line">
          {capabilities.map((c) => (
            <li key={c.id} id={c.id} className="border-t border-line py-9 grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.35fr]">
              <div>
                <h3 className="go-title">{c.name}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-ink-2 max-w-[400px]">{c.problem}</p>
              </div>
              <div>
                <p className="text-[19px] leading-[1.5]">{c.text}</p>
                <p className="mt-3 text-[17px] leading-[1.5] text-ink-2">For example: {c.example.charAt(0).toLowerCase() + c.example.slice(1)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Stage
        title="Watch two roles share one job."
        lead="One prepares the reply, another checks it, and a person has the last word."
        show={["ai-workforce", "ai-sales-assistant"]}
      />

      <Section id="problems" title="Start with the problem you have.">
        <GoRows items={[...entryRows(problemEntries), ...entryRows(industryEntries)]} />
      </Section>

      <Section id="journey" tone="snow" title="How we get there." lead="Five steps. Each one is agreed with you before it starts.">
        <Journey detailed />
        <p className="mt-8">
          <ChevLink href={howWeWork.path}>Safeguards, data and what to prepare</ChevLink>
        </p>
      </Section>

      <Section id="limits" title="What stays with people." lead="We don't build AI that does these things. We may be able to help with the admin around them, once we've checked the data and the risks.">
        <StaysWithPeople />
      </Section>

      <Questions items={questions} />
      <ConsultClosing title="Bring us one job." text="Tell us what it is, how often it comes up and which software it touches. That's enough to start." />
    </>
  );
}
