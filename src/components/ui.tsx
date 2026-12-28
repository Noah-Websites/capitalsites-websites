import Link from "next/link";
import type { ReactNode } from "react";
import { founder } from "@/data/founder";
import { contactHref } from "@/data/offers";

/** Building blocks for every page. Visual rules: DESIGN.md. */

const booking = founder.booking;
/** The one main action on the site. Falls back to the form if there is ever no booking page. */
export const CALL = { href: booking?.url ?? contactHref("custom-ai"), label: booking?.label ?? "Request a free call", note: booking?.note ?? "" };
export const MESSAGE = { href: contactHref("custom-ai"), label: "Send a message" };

export function Chevron() {
  return (
    <svg viewBox="0 0 8 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M1.5 1.5 6.5 7l-5 5.5" />
    </svg>
  );
}

export function ChevLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return external ? (
    <a href={href} className="chev" target="_blank" rel="noopener noreferrer">
      {children}
      <Chevron />
    </a>
  ) : (
    <Link href={href} className="chev">
      {children}
      <Chevron />
    </Link>
  );
}

export function Pill({ href, children, variant = "red" }: { href: string; children: ReactNode; variant?: "red" | "ghost" | "white" }) {
  const cls = `pill pill-${variant}`;
  // Red and white pills are the main actions; analytics counts their clicks (cta_click).
  const cta = variant === "ghost" ? undefined : "primary";
  return href.startsWith("http") ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" data-cta={cta}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls} data-cta={cta}>
      {children}
    </Link>
  );
}

/** Book a call, or write instead. */
export function CallButtons({ center = false, variant = "red" }: { center?: boolean; variant?: "red" | "white" }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-7 gap-y-3 ${center ? "justify-center" : ""}`}>
      <Pill href={CALL.href} variant={variant}>
        {CALL.label}
      </Pill>
      <ChevLink href={MESSAGE.href}>{MESSAGE.label}</ChevLink>
    </div>
  );
}

/** Page opening: one short headline and at most one sentence. */
export function PageTop({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-white">
      <div className="wrap pt-20 pb-16 text-center md:pt-32 md:pb-24">
        <h1 className="h-hero mx-auto max-w-[1000px]">{title}</h1>
        {lead && <p className="lead mx-auto mt-6 max-w-[620px]">{lead}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}

/** One idea, centred, with room around it. */
export function Screen({ id, title, lead, tone = "white", children }: { id?: string; title: ReactNode; lead?: ReactNode; tone?: "white" | "snow" | "black"; children?: ReactNode }) {
  const ground = { white: "bg-white", snow: "bg-snow", black: "bg-night text-night-text on-dark" }[tone];
  return (
    <section className={ground} id={id} aria-labelledby={id && `${id}-title`}>
      <div className="wrap py-24 text-center md:py-36">
        <h2 id={id && `${id}-title`} className="h-sec mx-auto max-w-[900px]">
          {title}
        </h2>
        {lead && <p className="lead mx-auto mt-5 max-w-[600px]">{lead}</p>}
        {children && <div className="mt-14 md:mt-20">{children}</div>}
      </div>
    </section>
  );
}

/** The last screen of a page. The only red ground on it. */
export function CallScreen({ title = "Which job keeps slipping through?" }: { title?: string }) {
  return (
    <section className="bg-red text-white on-dark" aria-labelledby="call-title">
      <div className="wrap py-24 text-center md:py-36">
        <h2 id="call-title" className="h-sec mx-auto max-w-[900px]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-balance text-[19px] leading-[1.45] md:text-[21px]">Book a free call. <span className="inline-block">{CALL.note}</span></p>
        <div className="mt-9">
          <CallButtons center variant="white" />
        </div>
      </div>
    </section>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" className="w-5 h-5 flex-none text-red" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 10.5 8.5 14.5 15.5 6" />
    </svg>
  );
}
