import type { Metadata } from "next";
import { ChevLink, PageTop } from "@/components/ui";
import { contactPage, homePage, servicesPage, websitesPage } from "@/data/pages";

export const metadata: Metadata = {
  title: "Page not found | CapitalSites",
  description: "This page doesn't exist or has moved.",
  alternates: {},
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageTop title="That page isn't here." lead="It may have moved. Try one of these.">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
        {[homePage, servicesPage, websitesPage, contactPage].map((p) => (
          <ChevLink key={p.path} href={p.path}>
            {p.name}
          </ChevLink>
        ))}
      </div>
    </PageTop>
  );
}
