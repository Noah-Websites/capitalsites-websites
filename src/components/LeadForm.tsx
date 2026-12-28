"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { noteConfirmed, noteSending, readSent, type Draft } from "@/lib/form-sent";

/** When the form service is slow, say so. Its confirmations have taken 86 seconds, so wait longer than that before letting the visitor try again. */
export const SLOW_MS = 15_000;
export const UNLOCK_MS = 100_000;
/** Told to a form the visitor came back to, when an earlier send is confirmed after all. */
const CONFIRMED_EVENT = "cs-form-confirmed";

type Status = "idle" | "sending" | "slow" | "timeout" | "failed" | "offline" | "returned" | "confirmed";
const StatusContext = createContext<{ status: Status; mailHref: string }>({ status: "idle", mailHref: "" });

const EMAIL = "capitalsitesottawa@gmail.com";
/** The form service's address for sending without leaving the page: same fields, same email to us. */
const backgroundAddress = (action: string) => action.replace("formsubmit.co/", "formsubmit.co/ajax/");

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
/** What the visitor filled in. Not the hidden fields, and not the spam trap. */
const typedFields = (form: HTMLFormElement) =>
  [...form.elements].filter((e): e is Field => e.matches('input:not([type="hidden"]), textarea, select') && !!(e as Field).name && !(e as Field).name.startsWith("_"));

/** An email to us with everything typed already in it, for when the form service fails. */
function mailWith(form: HTMLFormElement) {
  const lines = typedFields(form)
    .filter((f) => f.value.trim())
    .map((f) => `${f.labels?.[0]?.textContent?.replace("(optional)", "").trim() || f.name}: ${f.value.trim()}`);
  return `mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(lines.join("\n\n"))}`;
}

/** True only when the form service says it took the message. Its own errors arrive as other pages, or not at all. */
async function send(action: string, form: HTMLFormElement) {
  const fields = new URLSearchParams([...new FormData(form)].map(([k, v]) => [k, String(v)]));
  try {
    // keepalive: the send carries on if the visitor leaves. Browsers refuse it above 64 KB.
    const r = await fetch(backgroundAddress(action), { method: "POST", headers: { Accept: "application/json" }, body: fields, keepalive: String(fields).length < 60_000 });
    return r.ok && String(((await r.json()) as { success?: unknown }).success) === "true";
  } catch {
    return false;
  }
}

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
 * The form around the enquiry. It's still a plain HTML form that posts straight to the form service, so it works
 * without JavaScript. With JavaScript the same fields go in the background and the visitor stays here until the service
 * confirms, because its failures are bare error pages ("Host Error"). A second click is ignored while the first is on
 * its way, the visitor is told what's happening, and the button always comes back.
 */
export default function LeadForm({ lead, action, className, onDraft, children }: { lead: string; action: string; className: string; onDraft?: (draft: Draft) => void; children: ReactNode }) {
  const [status, setStatus] = useState<Status>("idle");
  const [mailHref, setMailHref] = useState("");
  const attempt = useRef(0);
  const here = useRef(true);
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const timers = useRef<number[]>([]);
  const offlineOnce = useRef(false);
  // For fields that aren't on the page until something is answered, such as the contractor questions.
  const draftFound = useRef(onDraft);
  useEffect(() => {
    draftFound.current = onDraft;
  });

  useEffect(() => {
    here.current = true;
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
    const onConfirmed = () => {
      if (!busy.current) setStatus("confirmed");
    };
    cameBack();
    window.addEventListener("pageshow", onShow);
    window.addEventListener(CONFIRMED_EVENT, onConfirmed);
    return () => {
      release();
      here.current = false; // a send that finishes later must not move a visitor who has gone elsewhere
      window.removeEventListener(CONFIRMED_EVENT, onConfirmed);
      window.removeEventListener("pageshow", onShow);
    };
  }, [lead]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return;
    const sent = e.currentTarget;
    // Browsers can be wrong about this, so a second press goes through.
    if (navigator.onLine === false && !offlineOnce.current) {
      offlineOnce.current = true;
      setStatus("offline");
      return;
    }
    // "yourbusiness.ca" is a fine answer. Send it as a full address, as the form always has.
    sent.querySelectorAll<HTMLInputElement>("input[data-web-address]").forEach((i) => {
      const v = i.value.trim();
      if (v) i.value = /^https?:\/\//i.test(v) ? v : `https://${v}`;
    });
    busy.current = true;
    offlineOnce.current = false;
    noteSending(lead, Object.fromEntries(typedFields(sent).map((f) => [f.name, f.value])));
    setMailHref(mailWith(sent));
    setStatus("sending");
    const mine = ++attempt.current;
    timers.current = [
      window.setTimeout(() => setStatus("slow"), SLOW_MS),
      window.setTimeout(() => {
        busy.current = false;
        setStatus("timeout");
      }, UNLOCK_MS),
    ];
    const accepted = await send(action, sent);
    if (accepted) {
      // Whichever send it was, even one the visitor has already repeated: the message is with us.
      noteConfirmed();
      if (here.current) window.location.assign("/thanks");
      else window.dispatchEvent(new Event(CONFIRMED_EVENT));
      return;
    }
    if (!here.current || mine !== attempt.current) return;
    timers.current.forEach(clearTimeout);
    busy.current = false;
    setStatus("failed");
  };

  return (
    <form ref={form} action={action} method="POST" data-lead-form={lead} className={className} onSubmit={onSubmit} onInput={(e) => mailHref && setMailHref(mailWith(e.currentTarget))}>
      <StatusContext.Provider value={{ status, mailHref }}>{children}</StatusContext.Provider>
    </form>
  );
}

const mail = (
  <a href={`mailto:${EMAIL}`} className="text-ink underline underline-offset-3 hover:text-red break-words">
    {EMAIL}
  </a>
);

const MESSAGES: Record<Exclude<Status, "idle">, ReactNode> = {
  sending: "Sending. This can take a minute, so please keep this page open.",
  slow: "Still sending. The form service is slow right now. You don't need to press the button again.",
  timeout: (
    <>
      This is taking too long. It may still go through, and this page will tell you if it does. To be sure, email it to us
      instead, or send it again.
    </>
  ),
  failed: <>We couldn&apos;t confirm that it was sent: the form service didn&apos;t answer properly. Everything you typed is still here. Email it to us instead, or send it again.</>,
  offline: <>You seem to be offline, so nothing was sent. Everything you typed is still here. Send it once you&apos;re connected, or write to {mail}.</>,
  returned: <>You pressed send earlier, but we couldn&apos;t confirm it. It may still have reached us. If you didn&apos;t see a thank-you page, check the form and send it again, or write to {mail}.</>,
  confirmed: "Your last message was sent. You only need to send another if you have something to add.",
};

/** The send button and what's happening, announced to screen readers. The button is never truly disabled, so it keeps focus. */
export function SendButton({ children }: { children: ReactNode }) {
  const { status, mailHref } = useContext(StatusContext);
  const sending = status === "sending" || status === "slow";
  return (
    <div>
      <button type="submit" aria-disabled={sending || undefined} className="pill pill-red w-full">
        {sending ? "Sending…" : children}
      </button>
      <p role="status" data-testid="send-status" className={`text-[15px] leading-[1.5] text-ink ${status === "idle" ? "" : "mt-3 rounded-xl bg-snow px-4 py-3"}`}>
        {status === "idle" ? "" : MESSAGES[status]}
      </p>
      {(status === "timeout" || status === "failed") && (
        <p className="mt-3">
          <a href={mailHref} className="pill pill-ghost w-full" data-testid="email-instead">
            Email it instead
          </a>
          <span className="mt-2 block text-center text-[13px] leading-[1.5] text-ink-2">Opens your email app with your message filled in. Or write to {mail}.</span>
        </p>
      )}
    </div>
  );
}
