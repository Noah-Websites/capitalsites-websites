"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import LeadForm, { SendButton } from "@/components/LeadForm";
import { AvailabilityBadge } from "@/components/offers";
import { ChevLink } from "@/components/ui";
import type { Founder } from "@/data/founder";
import { ATTRIBUTION_KEYS, captureAttribution, hasAttribution, type Attribution } from "@/lib/attribution";
import {
  availabilityInfo,
  contactOptions,
  getContactOption,
  listedOptions,
  placeholderFor,
  priceLine,
  resolveContactSlug,
  TRADES,
  type ContactSlug,
} from "@/data/offers";

export const FORM_ACTION = "https://formsubmit.co/capitalsitesottawa@gmail.com";
export const THANKS_URL = "https://www.capitalsites.ca/thanks";

/** What the form says about each AI product, from the product registry. */
export type ProductStatus = Record<string, { label: string; statement: string }>;


/* Tells the form about ?service=, now and when another link changes it. Must sit inside <Suspense>. */
function ServiceLink({ onService }: { onService: (service: string | null) => void }) {
  const service = useSearchParams().get("service");
  useEffect(() => onService(service), [service, onService]);
  return null;
}

export default function ContactForm({ status, booking }: { status: ProductStatus; booking: Founder["booking"] }) {
  const [value, setValue] = useState<ContactSlug | "">("");
  const [fromAlias, setFromAlias] = useState<string>();
  // The link's service is applied to the form that's already on the page. Swapping in a new form instead would wipe
  // what someone on a slow connection has typed by then. Each link counts once, so it can't undo a later choice.
  const applied = useRef<string | null>(null);
  const applyService = useCallback((service: string | null) => {
    if (service === applied.current) return;
    applied.current = service;
    const resolved = resolveContactSlug(service);
    if (!resolved) return;
    setValue(resolved.slug);
    setFromAlias(resolved.alias);
  }, []);
  // A service picked before the page's scripts arrived. Read while first drawing, because React then resets the list.
  const [early] = useState(() => (typeof document === "undefined" ? "" : (document.querySelector<HTMLSelectElement>("select#package")?.value ?? "")));
  // At start-up, before anything kept from a failed send is put back.
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    const choice = contactOptions.find((o) => o.label === early);
    if (!choice) return applyService(service);
    applied.current = service;
    setValue(choice.slug);
  }, [applyService, early]);
  const picked = getContactOption(value);
  const offer = picked?.offer;
  const product = picked && status[picked.slug];
  const customAi = picked?.slug === "custom-ai";
  // An old product link still shows and submits its own option; nobody else sees it.
  const options = picked?.hidden ? [picked, ...listedOptions] : listedOptions;
  const groups = [...new Set(options.map((o) => o.group))];
  // Optional, and only with a custom AI enquiry. A blank answer has no name, so it isn't sent at all.
  const [phone, setPhone] = useState("");
  const [trade, setTrade] = useState("");
  const [software, setSoftware] = useState("");
  const interestOnly = offer && offer.availability !== "available";
  // Campaign tags of the link that brought the visitor (src/lib/attribution.ts). Read after hydration, so the
  // prerendered form and a visit without tags send exactly the fields they always did.
  const [attribution, setAttribution] = useState<Attribution>({});
  useEffect(() => {
    setAttribution(captureAttribution());
  }, []);
  const tagged = hasAttribution(attribution);

  return (
    <div className="max-w-[1120px] mx-auto grid lg:grid-cols-[1fr_560px] lg:grid-rows-[auto_1fr] gap-10 lg:gap-x-16 items-start">
      <Suspense fallback={null}>
        <ServiceLink onService={applyService} />
      </Suspense>
      <div className="pt-2">
        <h1 className="h-page">Start with one job.</h1>
        <p className="subhead text-[19px] md:text-[21px] text-ink-2 mt-5 max-w-[440px]">
          Tell us about the office job that takes too much time, or the website that needs work. We aim to reply by email within two business days.
        </p>
        <p
          aria-live="polite"
          className={`max-lg:hidden mt-6 max-w-[440px] rounded-2xl bg-white ring-1 ring-line px-4 py-3 text-[14px] leading-[1.45] text-ink-2 ${picked ? "" : "hidden"}`}
          data-testid="picked-summary"
        >
          {picked && (
            <>
              You picked: <span className="font-semibold text-ink">{offer ? offer.name : (picked.display ?? picked.label)}</span>
              {offer ? ` (${priceLine(offer)})` : ""}
              {interestOnly ? `. ${availabilityInfo[offer.availability].status}.` : ""}
              {product ? `. ${product.label}.` : ""}
            </>
          )}
        </p>
      </div>

      <LeadForm
        action={FORM_ACTION}
        lead="contact"
        // These fields aren't on the page until custom AI is chosen, so a failed send puts them back here.
        onDraft={(d) => {
          if (d.phone) setPhone((now) => now || d.phone);
          if (d.industry) setTrade((now) => now || d.industry);
          if (d.current_software) setSoftware((now) => now || d.current_software);
        }}
        className="card-tile bg-white p-7 md:p-10 space-y-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)] lg:col-start-2 lg:row-start-1 lg:row-span-2"
      >
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_subject" value="New Project Inquiry - CapitalSites" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value={THANKS_URL} />
        {/* FormSubmit honeypot: people never see or fill it; bots that do are dropped. */}
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {/* The picked service's slug, so enquiries can be counted per product. */}
        <input type="hidden" name="service" value={value} data-testid="service-slug" />

        <div>
          <label htmlFor="package" className="field-label">What do you need?</label>
          {/* Native select laid over a visible label so long options wrap on phones. */}
          <div className="relative">
            <div
              aria-hidden
              className={`field field-select flex items-center py-3 leading-[1.35] ${picked ? "text-ink" : "text-ink-2"}`}
            >
              {picked ? (picked.display ?? picked.label) : "Choose one"}
            </div>
            <select
              id="package"
              name="package"
              required
              value={picked ? picked.label : ""}
              onChange={(e) => {
                const opt = contactOptions.find((o) => o.label === e.target.value);
                setValue(opt ? opt.slug : "");
                setFromAlias(undefined);
              }}
              aria-describedby="service-info"
              className="service-select absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            >
              <option value="" disabled>
                Choose one
              </option>
              {groups.map((g) => (
                <optgroup key={g} label={g}>
                  {options
                    .filter((o) => o.group === g)
                    .map((o) => (
                      <option key={o.slug} value={o.label}>
                        {o.display ?? o.label}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div id="service-info" aria-live="polite" className={`mt-3 rounded-xl bg-snow px-4 py-3 ${picked ? "" : "hidden"}`}>
            {offer && (
              <>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <p className="text-[15px] font-semibold text-ink" data-testid="service-price">
                    {offer.name}: {priceLine(offer)}
                  </p>
                  <AvailabilityBadge availability={offer.availability} label={offer.badge} />
                </div>
                <p className="text-[14px] text-ink-2 mt-1.5 leading-[1.45]" data-testid="service-description">
                  {offer.summary}
                  {interestOnly ? ` ${availabilityInfo[offer.availability].note}` : ""}
                </p>
                {/* Website Fix's published pay-after-it-works terms, shown where the visitor decides to enquire. */}
                {offer.slug === "fix" && offer.payment && (
                  <p className="text-[14px] text-ink mt-1.5 leading-[1.45]" data-testid="service-payment">
                    {offer.payment}
                  </p>
                )}
              </>
            )}
            {picked?.slug === "custom-ai" && (
              <>
                <p className="text-[15px] font-semibold text-ink" data-testid="service-price">
                  Free first call, then quoted per project
                </p>
                <p className="text-[14px] text-ink-2 mt-1 leading-[1.45]" data-testid="service-description">
                  The call takes 20 to 30 minutes. Noah, who would build it, reads your message.
                  Asking doesn&apos;t commit you to anything.
                </p>
              </>
            )}
            {product && (
              <>
                <p className="text-[15px] font-semibold text-ink" data-testid="service-price">
                  {picked.label}: {product.label.toLowerCase()}
                </p>
                <p className="text-[14px] text-ink-2 mt-1 leading-[1.45]" data-testid="service-description">
                  {product.statement}
                </p>
              </>
            )}
            {picked && !offer && !product && picked.slug !== "custom-ai" && (
              <>
                <p className="text-[15px] font-semibold text-ink" data-testid="service-price">
                  We&apos;ll recommend the right option
                </p>
                <p className="text-[14px] text-ink-2 mt-1 leading-[1.45]" data-testid="service-description">
                  Tell us what&apos;s going on and we&apos;ll suggest where to start.
                </p>
              </>
            )}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label">Name</label>
            <input type="text" id="name" name="name" required pattern=".*\S.*" title="Enter your name" placeholder="Your name" className="field" autoComplete="name" />
          </div>
          <div>
            <label htmlFor="business" className="field-label">Business name</label>
            <input type="text" id="business" name="business_name" required pattern=".*\S.*" title="Enter your business name" placeholder="Your business" className="field" autoComplete="organization" />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input type="email" id="email" name="email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address such as you@example.com" placeholder="you@example.com" className="field" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="website" className="field-label">Current website (optional)</label>
            <input type="text" id="website" name="current_website" placeholder="yourbusiness.ca" className="field" aria-describedby="website-help" />
            <p id="website-help" className="text-[13px] text-ink-2 mt-1.5">No website yet? Leave this blank.</p>
          </div>
        </div>
        <div>
          <label htmlFor="message" className="field-label">{customAi ? "Which job would you hand over?" : "Message"}</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            onInput={(e) => {
              const v = e.currentTarget.value;
              e.currentTarget.setCustomValidity(v && !v.trim() ? "Write a short message" : "");
            }}
            placeholder={placeholderFor(value, fromAlias)}
            className="field resize-y leading-[1.5]"
            aria-describedby="message-help"
          />
          <p id="message-help" className="text-[13px] text-ink-2 mt-1.5 leading-[1.45]">
            {picked?.slug === "custom-ai" && "Helpful to know: who does the job, how often, and which days suit you for a call. A few sentences is enough. "}
            Please leave out passwords, customer records and confidential documents.
          </p>
        </div>
        {customAi && (
          <fieldset className="grid gap-5 sm:grid-cols-2" data-testid="contractor-questions">
            <legend className="sr-only">Optional details</legend>
            <div>
              <label htmlFor="phone" className="field-label">Phone (optional)</label>
              <input
                type="tel"
                id="phone"
                name={phone.trim() ? "phone" : undefined}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d+().x\s-]/gi, ""))}
                maxLength={30}
                className="field"
                autoComplete="tel"
                aria-describedby="phone-help"
              />
              <p id="phone-help" className="text-[13px] text-ink-2 mt-1.5">Used only to answer your enquiry.</p>
            </div>
            <div>
              <label htmlFor="trade" className="field-label">Your trade (optional)</label>
              <select id="trade" name={trade ? "industry" : undefined} value={trade} onChange={(e) => setTrade(e.target.value)} className="field field-select">
                <option value="">Choose one</option>
                {TRADES.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="software" className="field-label">Software you use (optional)</label>
              <input
                type="text"
                id="software"
                name={software.trim() ? "current_software" : undefined}
                value={software}
                // The inbox separates fields with this character.
                onChange={(e) => setSoftware(e.target.value.replaceAll("|", "/"))}
                maxLength={200}
                placeholder="Jobber, QuickBooks"
                className="field"
                autoComplete="off"
              />
            </div>
          </fieldset>
        )}
        {/* Only the tags the link carried; none at all without them. Last, so they're the last rows of the email. */}
        {ATTRIBUTION_KEYS.map((k) =>
          attribution[k] ? <input key={k} type="hidden" name={k} value={attribution[k]} data-testid="attribution-field" /> : null,
        )}
        <SendButton>{picked?.slug === "custom-ai" ? "Request my consultation" : "Send message"}</SendButton>
        <p className="text-center text-[13px] text-ink-2 leading-[1.5]">
          Your enquiry is sent through FormSubmit, a third-party form service, to our inbox.{" "}
          {tagged ? (
            <span data-testid="attribution-note">
              We use it to reply to you. It also includes the campaign tags of the link you followed here, so we know which
              ad or link it came from.
            </span>
          ) : (
            "We only use it to reply to you."
          )}{" "}
          <Link href="/privacy" className="text-ink underline underline-offset-3 hover:text-red">
            Privacy
          </Link>
        </p>
      </LeadForm>

      {/* After the form, so on phones the form comes first; beside it from lg up. */}
      <div className="space-y-4 lg:col-start-1 lg:row-start-2">
        {picked?.slug === "custom-ai" && (
          <div className="max-w-[440px] pb-4" data-testid="next-steps">
            <h2 className="text-[17px] font-semibold">What happens next</h2>
            <ol className="mt-3 list-decimal pl-5 space-y-2 text-[17px] leading-[1.45] text-ink-2">
              <li>Noah, who founded CapitalSites and builds each project, reads your message. We aim to reply by email within two business days.</li>
              <li>If automation could help, we arrange a free call of 20 to 30 minutes.</li>
              <li>You get a plain recommendation. If it&apos;s a fit, a written scope and quote follow, and nothing starts until you agree.</li>
            </ol>
            {/* Only here: an automation call, so never beside a website service or an AI product. */}
            {booking && (
              <div className="mt-6">
                <p className="mb-2 text-[17px] leading-[1.45] text-ink-2">Rather pick a time now? {booking.note} Opens Calendly in a new tab.</p>
                <ChevLink href={booking.url}>{booking.label}</ChevLink>
              </div>
            )}
          </div>
        )}
        <p className="text-[17px] text-ink-2">
          Prefer email?{" "}
          <a href="mailto:capitalsitesottawa@gmail.com" className="text-ink underline underline-offset-3 hover:text-red">
            capitalsitesottawa@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
