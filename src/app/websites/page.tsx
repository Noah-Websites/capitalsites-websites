import type { ReactNode } from "react";
import FixTerms from "@/components/FixTerms";
import { ServiceSchema } from "@/components/marketing";
import { Check, PageTop, Pill } from "@/components/ui";
import { contactHref, firstYearNote, getOffer, paymentOf, planNumbers, priceFigure, priceNote, TERMS_NOTE, UNSETTLED_TERMS } from "@/data/offers";
import { websitesPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const fix = getOffer("fix");
const plan = getOffer("plan");
const n = planNumbers();
const unsettled = UNSETTLED_TERMS.replace(/^T/, "t");
/** The Website Plan's terms, as published before the redesign. */
const planTerms = [
  { term: "Commitment", text: `${n.months} months.` },
  { term: "Payment", text: `${paymentOf(plan)} ${TERMS_NOTE}` },
  { term: "Cancelling", text: `After your first ${n.months} months, yes, with 30 days notice, and we'll help you move your site wherever you want. Cancelling during the first ${n.months} months: ${unsettled}` },
  { term: "Ownership", text: `The website is yours once your first ${n.months} months are paid. What that covers, such as the design, content, code and domain: ${unsettled}` },
];
const description = `Website Fix: one problem fixed for ${priceFigure(fix)}, paid after it works. Website Plan: ${n.upfront} upfront, ${n.monthly}/month. Ottawa, London and across Canada.`;
export const metadata = pageMeta({ title: "Website Repair and Website Plan, Ontario | CapitalSites", description, path: websitesPage.path });

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[19px] font-semibold tracking-[-0.015em]">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((x) => (
          <li key={x} className="flex gap-3 text-[17px] leading-[1.45]">
            <Check />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Offer({ id, title, price, note, cta, href, children }: { id: string; title: string; price: string; note: string; cta: string; href: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="rounded-[28px] bg-snow px-6 py-14 md:px-14 md:py-20">
      <div className="mx-auto max-w-[960px]">
        <div className="text-center">
          <h2 id={`${id}-title`} className="h-tile">
            {title}
          </h2>
          <p className="h-page tabular mt-5">{price}</p>
          <p className="mx-auto mt-3 max-w-[460px] text-[17px] leading-[1.45] text-ink-2">{note}</p>
          <div className="mt-7">
            <Pill href={href}>{cta}</Pill>
          </div>
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export default function WebsitesPage() {
  return (
    <>
      <ServiceSchema name="Website Fix and Website Plan" description={description} path={websitesPage.path} serviceType="Website repair and maintenance" />
      <PageTop title="Websites, too." lead="Fix one problem, or have us build and look after the whole site." />
      <div className="mx-auto grid max-w-[1400px] gap-3 bg-white px-3 pb-3 md:gap-5 md:px-5 md:pb-5">
        <Offer id="website-fix" title={fix.name} price={priceFigure(fix)} note={`CAD, ${priceNote(fix)}.`} cta={fix.cta} href={contactHref("fix")}>
          <FixTerms />
        </Offer>
        <Offer id="website-plan" title={plan.name} price={`${n.upfront} upfront`} note={`CAD, then ${n.monthly}/month for ${n.months} months (${firstYearNote()}), then ${n.after}/month.`} cta={plan.cta} href={contactHref("plan")}>
          <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
            <List title="The build" items={plan.includes} />
            <List title="Every month" items={plan.monthlyIncludes!} />
          </div>
          <dl className="mt-12 grid gap-x-14 gap-y-7 md:grid-cols-2">
            {planTerms.map((t) => (
              <div key={t.term}>
                <dt className="text-[17px] font-semibold">{t.term}</dt>
                <dd className="mt-1 text-[17px] leading-[1.5] text-ink-2">{t.text}</dd>
              </div>
            ))}
          </dl>
        </Offer>
      </div>
      <p className="mx-auto max-w-[620px] px-6 py-20 text-center text-[19px] leading-[1.5] md:py-28">Already have a quote or an agreement with us, for these or anything else? It still stands.</p>
    </>
  );
}
