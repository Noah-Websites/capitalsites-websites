import type { ReactNode } from "react";
import FixTerms from "@/components/FixTerms";
import { ServiceSchema } from "@/components/marketing";
import { Check, PageTop, Pill } from "@/components/ui";
import { contactHref, firstYearNote, getOffer, paymentOf, planNumbers, priceFigure, priceNote, TERMS_NOTE } from "@/data/offers";
import { websitesPage } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

const fix = getOffer("fix");
const plan = getOffer("plan");
const n = planNumbers();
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
          <p className="mt-10 text-[17px] leading-[1.5] text-ink-2">
            {paymentOf(plan)} Your agreement says when the site becomes yours. {TERMS_NOTE}
          </p>
        </Offer>
      </div>
      <p className="mx-auto max-w-[620px] px-6 py-20 text-center text-[19px] leading-[1.5] md:py-28">Already have a quote or an agreement with us, for these or anything else? It still stands.</p>
    </>
  );
}
