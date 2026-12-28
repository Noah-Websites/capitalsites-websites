import Steps from "@/components/Steps";
import { CallButtons, CallScreen, PageTop } from "@/components/ui";
import { faq } from "@/data/automation";
import { AUTOMATION_PRICE, AUTOMATION_PRICE_NOTE } from "@/data/offers";
import { howPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How Contractor Automation Works | CapitalSites",
  description: "A free 30-minute call, a written scope and price, then a system you test before it goes live. Plus straight answers to contractors' questions.",
  path: howPage.path,
});

export default function HowItWorksPage() {
  return (
    <>
      <PageTop title="Nothing starts until you agree." lead="Three steps, one person to deal with.">
        <CallButtons center />
      </PageTop>

      <section className="bg-snow" aria-labelledby="steps-title">
        <div className="wrap py-24 md:py-36">
          <h2 id="steps-title" className="sr-only">
            The three steps
          </h2>
          <Steps full />
        </div>
      </section>

      <section className="bg-white" id="questions" aria-labelledby="questions-title">
        <div className="mx-auto max-w-[860px] px-6 py-24 md:py-36">
          <h2 id="questions-title" className="h-sec text-center">
            Fair questions.
          </h2>
          <div className="mt-12 border-b border-line md:mt-16">
            {faq.map((x) => (
              <details key={x.id} id={x.id} className="faq border-t border-line">
                <summary>
                  <h3>{x.q}</h3>
                  <svg viewBox="0 0 20 20" className="faq-mark" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                    <path d="M3 10h14" />
                    <path d="M10 3v14" className="faq-bar" />
                  </svg>
                </summary>
                <p>{x.id === "cost" ? `${AUTOMATION_PRICE} ${AUTOMATION_PRICE_NOTE}` : x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallScreen title="Ask us the rest." />
    </>
  );
}
