import ContactForm, { type ProductStatus } from "@/components/ContactForm";
import { contactPage } from "@/data/pages";
import registry from "@/data/registry/products.json";
import { resolveAll } from "@/lib/lifecycle";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact CapitalSites | Book a Free Call",
  description: "Book a free 30-minute call about one office job in your contracting company, or send a message. For contractors in Ontario and across Canada.",
  path: contactPage.path,
});

/** For old links that name an AI product: its status, worked out on the server from the registry. */
const status: ProductStatus = Object.fromEntries(resolveAll(registry).map((p) => [p.id, { label: p.policy.label, statement: p.state === "commercially-released" ? p.policy.statement : "We don't sell this as a ready-made product. Tell us about the job, and we'll suggest where to start." }]));

export default function ContactPage() {
  return (
    <section className="bg-snow px-4 md:px-6 py-16 md:py-28">
      <ContactForm status={status} />
    </section>
  );
}
