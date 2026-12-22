import { Suspense } from "react";
import ContactForm, { ContactFromParams, type ProductStatus } from "@/components/ContactForm";
import { products } from "@/data/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact CapitalSites | AI Consultations and Websites",
  description:
    "Request a custom AI consultation, register interest in an AI product, or ask about a website. For businesses in Ottawa, London, Ontario and across Canada.",
  path: "/contact",
});

/** Product status for the form, worked out on the server from the registry. */
const status: ProductStatus = Object.fromEntries(products.map((p) => [p.id, { label: p.policy.label, statement: p.policy.statement }]));

export default function ContactPage() {
  return (
    <section className="bg-snow px-4 md:px-6 py-16 md:py-24">
      <Suspense fallback={<ContactForm status={status} />}>
        <ContactFromParams status={status} />
      </Suspense>
    </section>
  );
}
