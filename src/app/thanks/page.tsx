import ThanksMarker from "@/components/ThanksMarker";
import { Pill, ChevLink } from "@/components/ui";
import { howWeWork, resourcesHub } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Thanks — CapitalSites",
  description: "Your message has been sent. We'll reply by email.",
  path: "/thanks",
  noindex: true,
});

export default function ThanksPage() {
  return (
    <section className="bg-snow px-6 py-24 md:py-36 text-center">
      <ThanksMarker />
      <div className="max-w-[640px] mx-auto">
        <h1 className="display text-[48px] md:text-[72px]">Thanks. It&apos;s sent.</h1>
        <p className="subhead text-[19px] md:text-[21px] text-ink-2 mt-5 leading-[1.45]">
          Your message is on its way to our inbox. We aim to reply by email within two business days. If you don&apos;t see a reply
          by then, check your junk folder, or write to{" "}
          <a href="mailto:capitalsitesottawa@gmail.com" className="text-ink underline underline-offset-3 hover:text-red break-words">
            capitalsitesottawa@gmail.com
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Pill href="/">Back to home</Pill>
          <Pill href={howWeWork.path} variant="ghost">How a project works</Pill>
        </div>
        <div className="mt-8">
          <ChevLink href={resourcesHub.path}>Free guides and calculators</ChevLink>
        </div>
      </div>
    </section>
  );
}
