"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { noteSending, readSent, type Draft } from "@/lib/form-sent";

/** When the form service is slow, say so; after a minute, let the visitor try again. */
export const SLOW_MS = 15_000;
export const UNLOCK_MS = 60_000;

type Status = "idle" | "sending" | "slow" | "timeout" | "offline" | "returned" | "confirmed";
const StatusContext = createContext<Status>("idle");

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
/** What the visitor filled in. Not the hidden fields, and not the spam trap. */
const typedFields = (form: HTMLFormElement) =>
  [...form.elements].filter((e): e is Field => e.matches('input:not([type="hidden"]), textarea, select') && !!(e as Field).name && !(e as Field).name.startsWith("_"));

/**
 * Puts back what was typed, only where the browser hasn't. A choice from a list comes back only on the same address: a
 * link to another service is a new choice. The events let React's own fields follow.
 */
function restore(form: HTMLFormElement, draft: Draft, samePage: boolean) {
  for (const f of typedFields(form)) {
    const v = draft[f.name];
    const select = f instanceof HTMLSelectElement;
    if (!v || f.value === v || (select ? !samePage : f.value)) continue;
    const proto = select ? HTMLSelectElement : f instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, "value")!.set!.call(f, v);
    f.dispatchEvent(new Event(select ? "change" : "input", { bubbles: true }));
  }
}

/**
 * The form around every enquiry (contact, audit, assessment). It's still a plain HTML form that posts straight to the
 * form service, so it works without JavaScript and sends exactly the same fields. This adds only what happens around
 * the send: a second click is ignored while the first is on its way, the visitor is told what's happening, and the
 * button always comes back, whether the service is slow, the connection fails or they return with Back.
 */
export default function LeadForm({ lead, action, className, onDraft, children }: { lead: string; action: string; className: string; onDraft?: (draft: Draft) => void; children: ReactNode }) {
  const [status, setStatus] = useState<Status>("idle");
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const timers = useRef<number[]>([]);
  const offlineOnce = useRef(false);
  // For fields that aren't on the page until something is answered, such as the assessment's self-check.
  const draftFound = useRef(onDraft);
  useEffect(() => {
    draftFound.current = onDraft;
  });

  useEffect(() => {
    const release = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      busy.current = false;
    };
    const cameBack = () => {
      release();
      const note = readSent();
      const draft = note?.form === lead && !note.confirmed ? note.draft : undefined;
      // After the page's own start-up, which would otherwise put the link's service back over the visitor's choice.
      if (draft) {
        const samePage = note?.page === window.location.search;
        timers.current = [
          window.setTimeout(() => {
            if (form.current) restore(form.current, draft, samePage);
            draftFound.current?.(draft);
          }, 0),
        ];
      }
      setStatus(note?.form === lead ? (note.confirmed ? "confirmed" : "returned") : "idle");
    };
    // Back can restore this page exactly as it was left, "Sending" included.
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) cameBack();
    };
    cameBack();
    window.addEventListener("pageshow", onShow);
    return () => {
      release();
      window.removeEventListener("pageshow", onShow);
    };
  }, [lead]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (busy.current) {
      e.preventDefault();
      return;
    }
    // Browsers can be wrong about this, so a second press goes through.
    if (navigator.onLine === false && !offlineOnce.current) {
      e.preventDefault();
      offlineOnce.current = true;
      setStatus("offline");
      return;
    }
    // "yourbusiness.ca" is a fine answer. Send it as a full address, as the form always has.
    e.currentTarget.querySelectorAll<HTMLInputElement>("input[data-web-address]").forEach((i) => {
      const v = i.value.trim();
      if (v) i.value = /^https?:\/\//i.test(v) ? v : `https://${v}`;
    });
    busy.current = true;
    offlineOnce.current = false;
    noteSending(lead, Object.fromEntries(typedFields(e.currentTarget).map((f) => [f.name, f.value])));
    setStatus("sending");
    timers.current = [
      window.setTimeout(() => setStatus("slow"), SLOW_MS),
      window.setTimeout(() => {
        busy.current = false;
        setStatus("timeout");
      }, UNLOCK_MS),
    ];
  };

  return (
    <form ref={form} action={action} method="POST" data-lead-form={lead} className={className} onSubmit={onSubmit}>
      <StatusContext.Provider value={status}>{children}</StatusContext.Provider>
    </form>
  );
}

const EMAIL = "capitalsitesottawa@gmail.com";
const mail = (
  <a href={`mailto:${EMAIL}`} className="text-ink underline underline-offset-3 hover:text-red break-words">
    {EMAIL}
  </a>
);

const MESSAGES: Record<Exclude<Status, "idle">, ReactNode> = {
  sending: "Sending. This can take up to 30 seconds, so please keep this page open.",
  slow: "Still sending. The form service is slow right now. You don't need to press the button again.",
  timeout: (
    <>
      We couldn&apos;t confirm that it was sent. It may still have reached us. Everything you typed is still here: you can
      send it again, or write to {mail}.
    </>
  ),
  offline: <>You seem to be offline, so nothing was sent. Everything you typed is still here. Send it once you&apos;re connected, or write to {mail}.</>,
  returned: <>You pressed send earlier, but we couldn&apos;t confirm it. It may still have reached us. If you didn&apos;t see a thank-you page, check the form and send it again, or write to {mail}.</>,
  confirmed: "Your last message was sent. You only need to send another if you have something to add.",
};

/** The send button and what's happening, announced to screen readers. The button is never truly disabled, so it keeps focus. */
export function SendButton({ children }: { children: ReactNode }) {
  const status = useContext(StatusContext);
  const sending = status === "sending" || status === "slow";
  return (
    <div>
      <button type="submit" aria-disabled={sending || undefined} className="pill pill-red w-full">
        {sending ? "Sending…" : children}
      </button>
      <p role="status" data-testid="send-status" className={`text-[15px] leading-[1.5] text-ink ${status === "idle" ? "" : "mt-3 rounded-xl bg-snow px-4 py-3"}`}>
        {status === "idle" ? "" : MESSAGES[status]}
      </p>
    </div>
  );
}
