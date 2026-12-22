import Link from "next/link";
import AttributionFields from "@/components/AttributionFields";
import LeadForm, { SendButton } from "@/components/LeadForm";
import { Check, ChevLink } from "@/components/ui";
import { contactHref } from "@/data/offers";
import { assessmentPage, guidePages } from "@/data/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Website Audit for Small Businesses | CapitalSites",
  description:
    "Request a free manual audit of your small business website from CapitalSites. For businesses in Ottawa, London, Ontario and across Canada.",
  path: "/audit",
});

const covers = ["Load speed and performance", "Mobile experience", "SEO basics", "Trust signals", "Conversion issues"];

export default function AuditPage() {
  return (
    <section className="bg-snow px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto grid lg:grid-cols-[1fr_480px] gap-10 lg:gap-16 items-start">
        <div className="pt-2">
          <h1 className="h-page">Free manual website audit.</h1>
          <p className="subhead text-[19px] md:text-[21px] text-ink-2 mt-5 max-w-[480px]">
            Send us your URL and we&apos;ll email you a detailed audit.
          </p>
          <h2 className="text-[17px] font-semibold mt-10">What the audit covers</h2>
          <ul className="mt-4 space-y-3">
            {covers.map((c) => (
              <li key={c} className="flex gap-3 text-[17px]">
                <Check />
                {c}
              </li>
            ))}
          </ul>
          <p className="text-[17px] text-ink-2 mt-10 max-w-[480px] leading-[1.5]">
            Rather check it yourself, or is the website not the problem?
          </p>
          <div className="mt-3 flex flex-col items-start gap-2">
            <ChevLink href={guidePages.checklist.path}>The 15-minute website checklist</ChevLink>
            <ChevLink href={assessmentPage.path}>Free technology assessment</ChevLink>
          </div>
        </div>

        <LeadForm
          action="https://formsubmit.co/capitalsitesottawa@gmail.com"
          lead="audit"
          className="card-tile bg-white p-7 md:p-10 space-y-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)]"
        >
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New Website Audit Request - CapitalSites" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_next" value="https://www.capitalsites.ca/thanks" />
          {/* FormSubmit honeypot: people never see or fill it; bots that do are dropped. */}
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div>
            <label htmlFor="name" className="field-label">Name</label>
            <input type="text" id="name" name="name" required pattern=".*\S.*" title="Enter your name" placeholder="Your name" className="field" autoComplete="name" />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input type="email" id="email" name="email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address such as you@example.com" placeholder="you@example.com" className="field" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="website" className="field-label">Website address</label>
            {/* Not type="url": that refuses "yourbusiness.ca". LeadForm adds https:// when it's sent. */}
            <input type="text" inputMode="url" id="website" name="website_url" data-web-address required pattern="\s*([hH][tT][tT][pP][sS]?:\/\/)?[^\s\/.@:?#]+(\.[^\s\/.@:?#]+)+(:\d+)?([\/?#]\S*)?\s*" title="Enter your website address, such as yourbusiness.ca" placeholder="yourbusiness.ca" className="field" autoComplete="url" autoCapitalize="none" spellCheck={false} />
          </div>
          <AttributionFields />
          <SendButton>Request free audit</SendButton>
          <p className="text-center text-[13px] text-ink-2">
            Delivered by email. No obligation.
          </p>
          <p className="text-center text-[13px] text-ink-2">
            <Link href={contactHref("plan")} className="text-ink underline underline-offset-3 hover:text-red">
              No website yet? Tell us about your business instead
            </Link>
          </p>
          <p className="text-center text-[13px] text-ink-2 leading-[1.5]">
            Your enquiry is sent through FormSubmit, a third-party form service, to our inbox. We only use it to reply to
            you.{" "}
            <Link href="/privacy" className="text-ink underline underline-offset-3 hover:text-red">
              Privacy
            </Link>
          </p>
        </LeadForm>
      </div>
    </section>
  );
}
