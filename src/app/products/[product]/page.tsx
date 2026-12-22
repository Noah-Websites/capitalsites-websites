import { notFound } from "next/navigation";
import { CONSULT, ConsultClosing, PageHero, ProductRows, Section, Stage, StatusBadge } from "@/components/ai";
import { CheckList } from "@/components/marketing";
import { ChevLink, Pill } from "@/components/ui";
import { cad, contactHref } from "@/data/offers";
import { problemEntries, productEntries, productsHub } from "@/data/pages";
import { getProduct, products } from "@/data/products";
import { PRODUCT_IDS } from "@/lib/lifecycle";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ product: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCT_IDS.map((product) => ({ product }));

export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).product);
  if (!p) return {};
  const full = `${p.name}: ${p.policy.label} | CapitalSites`;
  return pageMeta({
    title: full.length <= 60 ? full : `${p.name} | CapitalSites`,
    description: `${p.short} ${p.state === "commercially-released" ? "Available now." : `Status: ${p.policy.label.toLowerCase()}.`}`,
    path: p.path,
  });
}

/** The registry marks internal prototypes this way: the page explains them but invites no interest in them. */
const notOffered = (c: string) => /^not offered/i.test(c);

/** The registry's customer note as a sentence. Some products are internal prototypes with no customer yet. */
function customerLine(c: string) {
  if (!c) return undefined;
  if (notOffered(c)) return "We don't offer this to customers. The page shows an idea we're testing ourselves.";
  return `Who it's for: ${c.charAt(0).toLowerCase()}${c.slice(1)}.`;
}

/** Everything about status, price, claims and the button comes from p.policy (src/lib/lifecycle.ts). */
export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).product);
  if (!p) notFound();
  const entry = productEntries.find((e) => e.path === p.path)!;
  const paused = p.state === "temporarily-suspended";
  const internal = notOffered(p.intendedCustomer);
  const cta = paused ? { href: CONSULT.href, label: p.policy.cta.label } : { href: contactHref(p.id), label: p.policy.cta.label };
  const related = problemEntries.find((e) => e.path.endsWith(p.related))!;
  const others = products.filter((x) => x.id !== p.id && x.related === p.related).slice(0, 3);

  return (
    <div data-product={p.id} data-lifecycle={p.state}>
      <PageHero trail={[productsHub, entry]} title={p.headline} lead={p.lead}>
        {!internal && <Pill href={cta.href}>{cta.label}</Pill>}
        {!paused && p.demo !== "none" && <ChevLink href="#example">See an example</ChevLink>}
      </PageHero>

      <section className="bg-white" aria-labelledby="status">
        <div className="wrap pb-16 md:pb-20">
          <div className="border-y border-line py-7 grid gap-x-12 gap-y-4 md:grid-cols-[1fr_2fr] md:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="status" className="text-[19px] font-semibold tracking-[-0.015em]">{p.name}</h2>
              <StatusBadge state={p.state} label={p.policy.label} />
            </div>
            <p className="text-[17px] leading-[1.5]" data-testid="status-statement">
              {p.policy.statement}
              {internal && " This one is an internal prototype and isn't available to customers."}
              {p.priceCad !== null && ` Price: ${cad(p.priceCad)} CAD.`}
            </p>
          </div>
        </div>
      </section>

      {!paused && p.demo !== "none" && <Stage title="How it's meant to work." show={[p.id]} kind={p.demo} />}

      <Section id="problem" title={p.problem.replace(/\.?$/, ".")} lead={customerLine(p.intendedCustomer)}>
        {!internal && (<>
        <h3 className="text-[19px] font-semibold tracking-[-0.015em] mb-2">You might recognize this</h3>
        <ul className="grid gap-x-10 md:grid-cols-3">
          {p.signs.map((s) => (
            <li key={s} className="border-t border-line pt-5 pb-3 text-[19px] leading-[1.45] mt-3">
              {s}
            </li>
          ))}
        </ul>
        </>)}
      </Section>

      <Section id="capabilities" tone="snow" title={`${p.policy.capabilitiesTitle}.`} lead={p.state === "commercially-released" ? undefined : "These are plans, not promises. They can change as we test."}>
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          {p.planned.map((c) => (
            <li key={c.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{c.title}</h3>
              <p className="mt-2 text-[17px] leading-[1.5] text-ink-2">{c.text}</p>
            </li>
          ))}
        </ul>
        {p.policy.mayShowValidated ? (
          <div className="mt-14">
            <h3 className="text-[21px] font-semibold tracking-[-0.015em] mb-5">Tested so far</h3>
            {p.validated.length ? <CheckList items={p.validated} /> : <p className="text-[17px] text-ink-2">No results to publish yet.</p>}
          </div>
        ) : (
          <p className="mt-12 text-[17px] leading-[1.5]" data-testid="validated-none">
            <strong className="font-semibold">Validated so far: nothing yet.</strong> We&apos;ll list what has passed testing here once it has.
          </p>
        )}
      </Section>

      <Section id="limits" title="Its limits.">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <ul className="self-start border-b border-line">
            {p.limitations.map((l) => (
              <li key={l} className="border-t border-line py-5 text-[19px] leading-[1.45]">
                {l}
              </li>
            ))}
          </ul>
          {!internal && <div>
            <h3 className="text-[21px] font-semibold tracking-[-0.015em]">What it could change for you</h3>
            <div className="mt-5">
              <CheckList items={p.benefits} />
            </div>
            <p className="mt-5 text-[15px] leading-[1.5] text-ink-2">
              That&apos;s the aim. We have no customer results yet, so we don&apos;t quote figures.
            </p>
          </div>}
        </div>
      </Section>

      {others.length > 0 && (
        <Section id="related" tone="snow" title="Related products.">
          <ProductRows items={others} />
          <p className="mt-8">
            <ChevLink href={related.path}>{related.name} with custom AI</ChevLink>
          </p>
        </Section>
      )}

      {/* An internal prototype invites nothing: no interest, no consultation. */}
      {!internal && <ConsultClosing
        title={paused ? "Need this kind of help?" : "Does this sound like your week?"}
        text={paused ? "We can talk about building something around your work instead." : "Tell us how you handle it today. It helps us build the right thing, and it doesn't commit you to anything."}
        cta={cta}
        secondary={paused ? undefined : { href: CONSULT.href, label: "Ask about custom AI" }}
      />}
    </div>
  );
}
