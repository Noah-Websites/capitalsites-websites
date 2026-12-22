import type { Metadata } from "next";
import { GoRows, PageHero } from "@/components/ai";
import { customAiHub, productsHub, webHub } from "@/data/pages";

export const metadata: Metadata = {
  title: "Page not found | CapitalSites",
  description: "This page doesn't exist or has moved.",
  alternates: {},
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHero title="We can't find that page." lead="The address may be mistyped, or the page may have moved. Try one of these." />
      <div className="wrap pb-20 md:pb-28 -mt-6 md:-mt-10">
        <GoRows
          headingLevel={2}
          items={[
            { title: "Custom AI Solutions", text: "AI and automation built around one job in your business.", href: customAiHub.path },
            { title: "AI Products", text: "Eight products and where each one stands.", href: productsHub.path },
            { title: "Web Solutions", text: "Website repair, new websites and booking.", href: webHub.path },
            { title: "Contact", text: "Tell us what you were looking for.", href: "/contact" },
          ]}
        />
      </div>
    </>
  );
}
