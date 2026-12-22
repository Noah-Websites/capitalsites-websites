import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/marketing";
import { Pill } from "@/components/ui";
import WorkRun from "@/components/WorkRun";
import { journey, safeguards, staysWithPeople } from "@/data/custom-ai";
import { scenarios, type Scenario, type ScenarioId } from "@/data/demos";
import { contactHref } from "@/data/offers";
import type { PageEntry } from "@/data/pages";
import type { Product } from "@/data/products";
import type { DemoKind, Lifecycle } from "@/lib/lifecycle";

/** Building blocks for the Custom AI and AI Products pages. Visual rules: DESIGN.md. */

export const CONSULT = { href: contactHref("custom-ai"), label: "Request a consultation" };

export function Arrow({ className = "go-icon" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/** Left-aligned page opening: trail, headline, lead and actions. */
export function PageHero({ trail, title, lead, flush = false, children }: { trail?: { path: string; name: string }[]; title: string; lead: ReactNode; /** Less space below, when the next section is white too. */ flush?: boolean; children?: ReactNode }) {
  return (
    <section className="bg-white">
      <div className={`wrap pt-8 md:pt-10 ${flush ? "pb-2 md:pb-4" : "pb-16 md:pb-24"}`}>
        {trail && <Breadcrumbs trail={trail} />}
        <h1 className={`h-page max-w-[960px] ${trail ? "mt-10 md:mt-14" : "mt-8 md:mt-12"}`}>{title}</h1>
        <p className="lead mt-6 max-w-[680px]">{lead}</p>
        {children && <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ id, title, lead, tone = "white", children }: { id?: string; title: string; lead?: ReactNode; tone?: "white" | "snow" | "black"; children: ReactNode }) {
  const ground = { white: "bg-white", snow: "bg-snow", black: "bg-night text-night-text on-dark" }[tone];
  return (
    <section className={ground} aria-labelledby={id}>
      <div className="wrap py-20 md:py-28">
        <h2 id={id} className="h-sec max-w-[820px]">{title}</h2>
        {lead && <p className="lead mt-4 max-w-[680px]">{lead}</p>}
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

/** The red stage. One per page. */
export function Stage({ title, lead, show, kind = "illustrative" }: { title: string; lead?: string; show: ScenarioId[]; kind?: Exclude<DemoKind, "none"> }) {
  const items: Scenario[] = show.map((id) => scenarios[id]);
  return (
    <section className="stage" id="example" aria-labelledby="example-title">
      <div className="wrap py-14 md:py-20">
        <h2 id="example-title" className="h-sec max-w-[820px]">{title}</h2>
        {lead && <p className="mt-4 max-w-[680px] text-[17px] md:text-[19px] leading-[1.5]">{lead}</p>}
        <div className="mt-8 md:mt-10">
          <WorkRun items={items} kind={kind} />
        </div>
      </div>
    </section>
  );
}

const statusStyle: Record<Lifecycle, string> = {
  "in-development": "",
  "internal-validation": "",
  "pilot-authorized": "",
  "commercially-released": "status-solid",
  "temporarily-suspended": "status-muted",
};

export function StatusBadge({ state, label }: { state: Lifecycle; label: string }) {
  return (
    <span className={`status ${statusStyle[state]}`} data-lifecycle={state}>
      {label}
    </span>
  );
}

/** Products as rows, each with its status in words. */
export function ProductRows({ items, headingLevel = 3 }: { items: Product[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="border-b border-line">
      {items.map((p) => (
        <li key={p.id}>
          <Link href={p.path} className="go md:grid-cols-[1.05fr_1.25fr_150px_auto]!">
            <H className="go-title text-[1.375rem]! md:text-[1.5rem]!">{p.name}</H>
            <p className="col-start-1 md:col-start-auto text-[17px] leading-[1.45] text-ink-2">{p.short}</p>
            <span className="col-start-1 md:col-start-auto mt-2 md:mt-0">
              <StatusBadge state={p.state} label={p.policy.label} />
            </span>
            <span className="row-start-1 col-start-2 md:row-start-auto md:col-start-auto">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function GoRows({ items, headingLevel = 3 }: { items: { title: string; text: string; href: string }[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <ul className="border-b border-line">
      {items.map((r) => (
        <li key={r.title}>
          <Link href={r.href} className="go">
            <H className="go-title">{r.title}</H>
            <p className="col-start-1 text-[17px] leading-[1.45] text-ink-2 max-w-[640px]">{r.text}</p>
            <span className="row-start-1 row-span-2 col-start-2">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const entryRows = (pages: PageEntry[]) => pages.map((p) => ({ title: p.name, text: p.blurb, href: p.path }));

/** The project journey: five steps in order. */
export function Journey({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={detailed ? "border-b border-line" : "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5"}>
      {journey.map((s, i) => (
        <li key={s.title} className={detailed ? "grid gap-x-10 gap-y-2 md:grid-cols-[48px_170px_1fr] lg:grid-cols-[64px_240px_1fr_220px] py-8 border-t border-line" : "border-t-2 border-ink pt-5"}>
          <span className="font-[family-name:var(--font-display)] text-[24px] font-bold tabular" aria-hidden>
            {i + 1}
          </span>
          <h3 className={`text-[21px] font-semibold tracking-[-0.015em] ${detailed ? "" : "mt-2"}`}>{s.title}</h3>
          <p className={`text-[17px] leading-[1.5] text-ink-2 ${detailed ? "" : "mt-2"}`}>{detailed ? s.text : s.text.split(". ")[0].replace(/\.?$/, ".")}</p>
          {detailed && (
            <p className="text-[15px] leading-[1.45] md:max-lg:col-start-3">
              <span className="block text-ink-2">You get</span>
              <span className="font-semibold">{s.you}</span>
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Safeguards() {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {safeguards.map((s) => (
        <li key={s.title} className="border-t border-white/25 py-6">
          <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{s.title}</h3>
          <p className="mt-2 text-[17px] leading-[1.5] text-night-muted">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="bg-white">
      <div className="wrap py-20 md:py-28 grid gap-x-16 gap-y-8 lg:grid-cols-[320px_1fr]">
        <h2 className="h-sec">Questions people ask.</h2>
        <dl className="border-b border-line">
          {items.map(({ q, a }) => (
            <div key={q} className="border-t border-line py-6">
              <dt className="text-[21px] font-semibold tracking-[-0.015em]">{q}</dt>
              <dd className="mt-2 text-[17px] leading-[1.55] text-ink-2 max-w-[680px]">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** What we never hand to AI, beside the admin around it that might be fine. */
export function StaysWithPeople() {
  return (
    <dl className="grid gap-x-12 border-b border-line sm:grid-cols-2 sm:border-b-0">
      {staysWithPeople.map((x) => (
        <div key={x.never} className="border-t border-line py-6">
          <dt className="text-[19px] font-semibold leading-[1.4] tracking-[-0.015em]">{x.never}</dt>
          <dd className="mt-2 text-[17px] leading-[1.5] text-ink-2">Might be possible: {x.maybe.charAt(0).toLowerCase() + x.maybe.slice(1)}.</dd>
        </div>
      ))}
    </dl>
  );
}

export function ConsultClosing({ title, text, cta = CONSULT, secondary }: { title: string; text: string; cta?: { href: string; label: string }; secondary?: { href: string; label: string } }) {
  return (
    <section className="bg-ink text-white on-dark">
      <div className="wrap py-20 md:py-28 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="h-sec max-w-[720px]">{title}</h2>
          <p className="mt-4 max-w-[620px] text-[17px] md:text-[19px] leading-[1.5] text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Pill href={cta.href}>{cta.label}</Pill>
          {secondary && (
            <Pill href={secondary.href} variant="ghost">
              {secondary.label}
            </Pill>
          )}
        </div>
      </div>
    </section>
  );
}
