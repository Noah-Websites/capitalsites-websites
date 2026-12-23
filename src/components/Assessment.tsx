"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import AttributionFields from "@/components/AttributionFields";
import { FORM_ACTION, THANKS_URL } from "@/components/ContactForm";
import LeadForm, { SendButton } from "@/components/LeadForm";
import { Check, ChevLink } from "@/components/ui";
import { ANSWER_LABELS, answeredCount, findings, QUESTIONS, summaryText, type Answer, type Answers } from "@/lib/self-check";

const AREAS = ["Website", "Enquiries", "Admin"] as const;
/** The areas the assessment covers, and the optional questions that inform it. */
const LOOK_AT = [
  "Your website on a phone and a computer",
  "How enquiries reach you, and where they get missed",
  "Booking and scheduling",
  "Admin you do over and over",
  "The software you already use, and what connects",
  "Steps that could be automated",
];
const DETAILS = [
  { name: "contact_and_booking", label: "How do customers contact and book you today?", example: "e.g. mostly calls and texts, some through Facebook" },
  { name: "software", label: "Which software do you use?", example: "e.g. Gmail, Google Calendar, QuickBooks" },
  { name: "weekly_time", label: "What takes too much of your time each week?", example: "e.g. typing up quotes in the evening" },
];
const CHOICES: Answer[] = ["yes", "no", "unsure"];

/**
 * The free assessment: a self-check that gives its result on the page, then an optional request for us to look.
 * The answers stay in the browser. They're put in a visible, editable box in the request form, so nothing is
 * sent that the visitor can't see. The request uses the same form service and field names as the contact form.
 */
export default function Assessment() {
  const [answers, setAnswers] = useState<Answers>({});
  const [shown, setShown] = useState(false);
  const [summary, setSummary] = useState("");
  /** The answers came back after a send that failed, so the box shows without the questions being answered again. */
  const [restored, setRestored] = useState(false);
  const resultHeading = useRef<HTMLHeadingElement>(null);

  const count = answeredCount(answers);
  const list = findings(answers);

  const choose = (id: string, a: Answer) => {
    const next = { ...answers, [id]: a };
    setAnswers(next);
    if (shown) setSummary(summaryText(next));
  };
  const show = () => {
    setShown(true);
    // Showing the result with nothing answered must not wipe answers that came back.
    if (count > 0 || !restored) setSummary(summaryText(answers));
    requestAnimationFrame(() => resultHeading.current?.focus());
  };
  const reset = () => {
    setAnswers({});
    setShown(false);
    setSummary("");
    setRestored(false);
  };

  return (
    <>
      <section id="check" className="tile tile-snow px-3 md:px-6 py-24 md:py-32">
        <div className="max-w-[860px] mx-auto">
          <div className="text-center px-3">
            <h2 className="headline text-[40px] md:text-[56px]">Nine questions.</h2>
            <p className="subhead text-[19px] md:text-[24px] mt-3 text-ink-2">
              Your answers stay on this page unless you choose to send them.
            </p>
          </div>
          <form className="card-tile bg-white mt-12 p-6 sm:p-10" onSubmit={(e) => { e.preventDefault(); show(); }}>
            {AREAS.map((area) => (
              <div key={area} className="[&:not(:first-child)]:mt-12">
                <h3 className="headline text-[32px] md:text-[36px]">{area}</h3>
                <div className="mt-4 divide-y divide-line border-y border-line">
                  {QUESTIONS.filter((q) => q.area === area).map((q) => (
                    <fieldset key={q.id} className="py-5">
                      <legend className="float-left w-full text-[17px] font-medium leading-[1.45]">{q.question}</legend>
                      <div className="clear-both pt-3 flex flex-wrap gap-2">
                        {CHOICES.map((a) => (
                          <label
                            key={a}
                            className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full ring-1 ring-line text-[15px] font-medium cursor-pointer hover:ring-ink has-checked:bg-ink has-checked:text-white has-checked:ring-ink has-focus-visible:outline-3 has-focus-visible:outline-ink has-focus-visible:outline-offset-3"
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={a}
                              checked={answers[q.id] === a}
                              onChange={() => choose(q.id, a)}
                              className="sr-only"
                            />
                            {ANSWER_LABELS[a]}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" className="pill pill-red">
                See what to fix first
              </button>
              {count > 0 && (
                <button type="button" className="pill demo-quiet" onClick={reset}>
                  Start over
                </button>
              )}
              <p className="text-[15px] text-ink-2">
                {count} of {QUESTIONS.length} answered
              </p>
            </div>
          </form>

          {shown && (
            <div className="card-tile bg-white mt-3 p-6 sm:p-10" data-testid="assessment-result">
              <h3 ref={resultHeading} tabIndex={-1} className="headline text-[32px] md:text-[36px] outline-none">
                {count === 0 ? "Answer at least one question." : list.length === 0 ? "Nothing stands out." : list.length === 1 ? "Fix this first." : "Fix these first."}
              </h3>
              {count === 0 && <p className="text-[17px] text-ink-2 mt-3 leading-[1.5]">Then press the button again. “Not sure” is a fine answer.</p>}
              {count > 0 && list.length === 0 && (
                <p className="text-[17px] text-ink-2 mt-3 leading-[1.5]">
                  {count === QUESTIONS.length
                    ? "You have the basics covered. If something still takes too much of your week, the calculators can help you decide whether it's worth changing."
                    : "Nothing so far. Answer the rest to be sure."}
                </p>
              )}
              {list.length > 0 && (
                <ol className="mt-6 divide-y divide-line border-t border-line">
                  {list.map((q, i) => (
                    <li key={q.id} className="py-7 grid gap-x-6 sm:grid-cols-[40px_1fr]">
                      <span aria-hidden className="headline tabular text-[32px] leading-none">{i + 1}</span>
                      <div>
                        <h4 className="text-[21px] font-semibold tracking-[-0.015em]">{answers[q.id] === "unsure" ? q.possible : q.finding}</h4>
                        <p className="text-[17px] text-ink-2 mt-2 leading-[1.5]">{q.why}</p>
                        <p className="text-[17px] mt-3 leading-[1.5]">
                          <strong className="font-semibold">Do this first:</strong> {q.doFirst}
                        </p>
                        <p className="mt-3">
                          <ChevLink href={q.link.href}>{q.link.label}</ChevLink>
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              {list.some((q) => q.area !== "Website") && (
                <p className="mt-4 text-[17px] leading-[1.5]">
                  Is somebody retyping or chasing this by hand every week? <ChevLink href="/contact?service=custom-ai">Request a free consultation</ChevLink>
                </p>
              )}
              {count > 0 && (
                <p className="text-[14px] text-ink-2 mt-4 leading-[1.5]">
                  This is based only on your answers. Nobody has looked at your website or your systems yet.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <section id="request" className="bg-white px-4 md:px-6 py-24 md:py-32">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-[1fr_560px] gap-10 lg:gap-16 items-start">
          <div>
            <h2 className="headline text-[40px] md:text-[56px]">Want us to look?</h2>
            <p className="text-[17px] md:text-[19px] text-ink-2 mt-4 leading-[1.5] max-w-[440px]">
              Tell us how customers find you, contact you and book you today. A person reviews it and emails you a short
              written assessment.
            </p>
            <h3 className="text-[17px] font-semibold mt-10">What we look at</h3>
            <ul className="mt-3 space-y-2.5 max-w-[440px]">
              {LOOK_AT.map((t) => (
                <li key={t} className="flex gap-3 text-[17px] leading-[1.45]">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <h3 className="text-[17px] font-semibold mt-10">What you get back</h3>
            <dl className="mt-3 space-y-4 text-[17px] leading-[1.45] max-w-[440px]">
              <div>
                <dt className="font-semibold">Verified issues</dt>
                <dd className="text-ink-2">Things we saw on your public website or you confirmed, with what we based them on.</dd>
              </div>
              <div>
                <dt className="font-semibold">Potential improvements</dt>
                <dd className="text-ink-2">Ideas worth considering, clearly marked as not verified.</dd>
              </div>
            </dl>
            <p className="text-[17px] text-ink-2 mt-4 leading-[1.5] max-w-[440px]">
              Each one says how to fix it yourself, or with us. If something we mention is still being tested, we say so.
            </p>
            <h3 className="text-[17px] font-semibold mt-10">What it doesn&apos;t include</h3>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-[17px] text-ink-2 leading-[1.45] max-w-[440px]">
              <li>Logging in to your accounts. We won&apos;t ask for a password.</li>
              <li>Promised savings or results.</li>
              <li>Security testing, or legal, tax or accounting advice.</li>
              <li>Fixing things. If you want that, you get a written price first.</li>
            </ul>
            <p className="text-[17px] text-ink-2 mt-6 leading-[1.5] max-w-[440px]">
              You don&apos;t have to buy anything.
            </p>
            <p className="mt-4">
              <ChevLink href="/audit">Only want your website checked?</ChevLink>
            </p>
          </div>

          <LeadForm
            action={FORM_ACTION}
            lead="assessment"
            onDraft={(d) => {
              if (!d.self_check) return;
              setSummary((now) => now || d.self_check);
              setRestored(true);
            }}
            className="card-tile bg-white p-7 md:p-10 space-y-5 ring-1 ring-line"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New Technology Assessment Request - CapitalSites" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={THANKS_URL} />
            {/* FormSubmit honeypot: people never see or fill it; bots that do are dropped. */}
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {/* Counts these enquiries on their own, like the contact form's service slug. */}
            <input type="hidden" name="service" value="assessment" />

            <div>
              <label htmlFor="message" className="field-label">What&apos;s the biggest problem?</label>
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                onInput={(e) => {
                  const v = e.currentTarget.value;
                  e.currentTarget.setCustomValidity(v && !v.trim() ? "Write a short message" : "");
                }}
                placeholder="For example: customers say they filled in our form, but we never got it"
                className="field resize-none leading-[1.5]"
                aria-describedby="message-help"
              />
              <p id="message-help" className="text-[13px] text-ink-2 mt-1.5">
                Please leave out passwords and your customers&apos; personal details.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">Name</label>
                <input type="text" id="name" name="name" required pattern=".*\S.*" title="Enter your name" className="field" autoComplete="name" />
              </div>
              <div>
                <label htmlFor="business" className="field-label">Business name</label>
                <input type="text" id="business" name="business_name" required pattern=".*\S.*" title="Enter your business name" className="field" autoComplete="organization" />
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input type="email" id="email" name="email" required pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Enter an email address such as you@example.com" className="field" autoComplete="email" />
              </div>
              <div>
                <label htmlFor="phone" className="field-label">Phone (optional)</label>
                <input type="tel" id="phone" name="phone" className="field" autoComplete="tel" />
              </div>
            </div>
            <fieldset className="border-t border-line pt-5">
              <legend className="float-left w-full text-[17px] font-semibold">The rest is optional</legend>
              <p className="clear-both text-[14px] text-ink-2 pt-1 leading-[1.45]">The more you tell us, the more useful the assessment.</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="website" className="field-label">Website</label>
                  <input type="text" id="website" name="current_website" placeholder="yourbusiness.ca" className="field" />
                </div>
                <div>
                  <label htmlFor="industry" className="field-label">Kind of business</label>
                  <input type="text" id="industry" name="industry" placeholder="e.g. roofing" className="field" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="location" className="field-label">City and province</label>
                  <input type="text" id="location" name="location" className="field" />
                </div>
                {DETAILS.map((d) => (
                  <div key={d.name} className="sm:col-span-2">
                    <label htmlFor={d.name} className="field-label">{d.label}</label>
                    <textarea id={d.name} name={d.name} rows={2} placeholder={d.example} className="field resize-none leading-[1.5]" />
                  </div>
                ))}
              </div>
            </fieldset>
            {((shown && count > 0) || restored) && (
              <div>
                <label htmlFor="self-check" className="field-label">Your answers (optional)</label>
                <textarea
                  id="self-check"
                  name="self_check"
                  rows={6}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="field leading-[1.5] text-[15px]"
                  aria-describedby="self-check-help"
                />
                <p id="self-check-help" className="text-[13px] text-ink-2 mt-1.5">
                  This is sent with your request. Edit it, or clear it to leave it out.
                </p>
              </div>
            )}
            <AttributionFields />
            <SendButton>Request my assessment</SendButton>
            <p className="text-center text-[13px] text-ink-2 leading-[1.5]">
              Your request is sent through FormSubmit, a third-party form service, to our inbox. We use your
              answers only to prepare your assessment and reply to you. We don&apos;t sell them.{" "}
              <Link href="/privacy" className="text-ink underline underline-offset-3 hover:text-red">
                Privacy
              </Link>
            </p>
          </LeadForm>
        </div>
      </section>
    </>
  );
}
