import { Suspense } from "react";
import ContactForm, { ContactFromParams } from "@/components/ContactForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact CapitalSites | Websites in Ottawa & London, ON",
  description:
    "Email CapitalSites about a website fix or a new website for your business in Ottawa, London, Ontario or anywhere in Canada.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-snow px-4 md:px-6 py-16 md:py-24">
      <Suspense fallback={<ContactForm />}>
        <ContactFromParams />
      </Suspense>
    </section>
  );
}
