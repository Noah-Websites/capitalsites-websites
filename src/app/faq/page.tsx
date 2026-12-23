import { CONSULT, ConsultClosing, PageHero } from "@/components/ai";
import { Pill } from "@/components/ui";
import { faq } from "@/data/custom-ai";
import { faqPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contractor Automation Questions, Answered | CapitalSites",
  description:
    "Straight answers for contractors: what custom automation costs, which software it can work with, what happens when AI is wrong and what we haven't done.",
  path: faqPage.path,
});

export default function FaqPage() {
  return (
    <>
      <PageHero trail={[faqPage]} title="Straight answers for contractors." lead="Including the ones a new company would rather not be asked.">
        <Pill href={CONSULT.href}>{CONSULT.label}</Pill>
      </PageHero>
      {faq.map((g, i) => (
        <section key={g.title} className={i % 2 ? "bg-white" : "bg-snow"}>
          <div className="wrap py-16 md:py-24 grid gap-x-16 gap-y-8 lg:grid-cols-[320px_1fr]">
            <h2 className="h-sec">{g.title}</h2>
            <dl className="border-b border-line">
              {g.items.map((x) => (
                <div key={x.id} id={x.id} className="border-t border-line py-6">
                  <dt className="text-[21px] font-semibold tracking-[-0.015em]">{x.q}</dt>
                  <dd className="mt-2 text-[17px] leading-[1.55] text-ink-2 max-w-[680px]">{x.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
      <ConsultClosing title="Yours isn't here?" text="Ask it. A person reads every message, and asking doesn't commit you to anything." />
    </>
  );
}
