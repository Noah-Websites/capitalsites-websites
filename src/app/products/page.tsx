import { CONSULT, ConsultClosing, PageHero, ProductRows, Section, Stage } from "@/components/ai";
import { ChevLink, Pill } from "@/components/ui";
import { customAiHub, productsHub } from "@/data/pages";
import { catalogueStatus, products } from "@/data/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Products for Business and Their Status | CapitalSites",
  description:
    "Eight AI products from CapitalSites for enquiries, support, documents, sales, reporting and admin. See what each is meant to do and where it stands.",
  path: productsHub.path,
});

export default function ProductsPage() {
  return (
    <>
      <PageHero trail={[productsHub]} title="Eight everyday jobs. One product for each." lead={catalogueStatus()}>
        <Pill href="#catalogue">See the products</Pill>
        <ChevLink href={customAiHub.path}>Need something now? See custom AI</ChevLink>
      </PageHero>

      <Section id="catalogue" tone="snow" title="The catalogue.">
        <ProductRows items={products} />
      </Section>

      <Stage
        title="The idea behind all eight."
        lead="Something comes in. The product picks out what matters, prepares the next step and waits for a person."
        show={["ai-receptionist", "ai-customer-support", "ai-business-analyst"]}
      />

      <Section id="statuses" title="What the labels mean." lead="We only change a label when the product has earned it.">
        <dl className="grid gap-x-12 md:grid-cols-2">
          {[
            ["In development", "We're building it. You can register interest, unless the product is marked not available."],
            ["Internal validation", "It's built, and we're testing it ourselves with fictional data."],
            ["Pilot", "A few businesses can ask to try it, on terms agreed in writing."],
            ["Available", "Approved for sale. We confirm the scope and price in writing first."],
            ["Paused", "We've stopped taking requests while we fix or rethink something."],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-line py-6">
              <dt className="text-[19px] font-semibold tracking-[-0.015em]">{t}</dt>
              <dd className="mt-1.5 text-[17px] leading-[1.5] text-ink-2">{d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ConsultClosing
        title="Can't wait for a product?"
        text="If the job is costing you time today, we can look at building something around it."
        cta={CONSULT}
      />
    </>
  );
}
