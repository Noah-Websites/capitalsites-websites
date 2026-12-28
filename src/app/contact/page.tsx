import ContactForm, { type ProductStatus } from "@/components/ContactForm";
import { founder } from "@/data/founder";
import registry from "@/data/registry/products.json";
import { resolveAll } from "@/lib/lifecycle";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact CapitalSites | Free Automation Consultation",
  description:
    "Tell us about one office job in your contracting company. The first call is free and takes 20 to 30 minutes. For contractors in Ontario and across Canada.",
  path: "/contact",
});

/** For old links that name an AI product: its status, worked out on the server from the registry. */
const status: ProductStatus = Object.fromEntries(resolveAll(registry).map((p) => [p.id, { label: p.policy.label, statement: p.policy.statement }]));

export default function ContactPage() {
  return (
    <section className="bg-snow px-4 md:px-6 py-16 md:py-24">
      <ContactForm status={status} booking={founder.booking} />
    </section>
  );
}
