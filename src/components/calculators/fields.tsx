"use client";

import { useId, useState, type ReactNode } from "react";
import { dollars, parseNumber, paybackText, type Improvement, type Scenarios } from "@/lib/calculators";

export type FieldDef = {
  key: string;
  label: string;
  help?: string;
  /** Shown inside the box on the right, e.g. "hours" or "%". */
  unit?: string;
  max: number;
  optional?: boolean;
  example: string;
};

export type Values = Record<string, string>;

function problem(raw: string, f: FieldDef): string | null {
  const p = parseNumber(raw, f.max);
  if (p.ok || p.reason === "empty") return null;
  if (p.reason === "negative") return "Use zero or more.";
  if (p.reason === "too-big") return `Use ${f.max.toLocaleString("en-CA")} or less.`;
  return "Use numbers only.";
}

/** Typed text for a set of fields, with the parsed numbers and what is still missing or wrong. */
export function useFields(defs: FieldDef[], initial: Values = {}) {
  const blank = () => Object.fromEntries(defs.map((f) => [f.key, initial[f.key] ?? ""]));
  const [values, setValues] = useState<Values>(blank);
  const errors = Object.fromEntries(defs.map((f) => [f.key, problem(values[f.key], f)]));
  const num = (key: string) => {
    const p = parseNumber(values[key], defs.find((f) => f.key === key)!.max);
    return p.ok ? p.value : null;
  };
  return {
    values,
    errors,
    num,
    set: (key: string, v: string) => setValues((s) => ({ ...s, [key]: v })),
    fillExample: () => setValues(Object.fromEntries(defs.map((f) => [f.key, f.example]))),
    clear: () => setValues(blank()),
    hasErrors: Object.values(errors).some(Boolean),
    missing: defs.filter((f) => !f.optional && !values[f.key].trim()),
  };
}
export type Fields = ReturnType<typeof useFields>;

export function NumberField({ def, fields }: { def: FieldDef; fields: Fields }) {
  const id = useId();
  const error = fields.errors[def.key];
  const describedBy = [def.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {def.label}
        {def.optional && <span className="font-normal text-ink-2"> (optional)</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className={`field tabular ${def.unit ? "pr-20" : ""}`}
          value={fields.values[def.key]}
          onChange={(e) => fields.set(def.key, e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          data-calc={def.key}
        />
        {def.unit && (
          <span aria-hidden className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[15px] text-ink-2">
            {def.unit}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-[14px] font-semibold mt-1.5">
          Check this number. {error}
        </p>
      )}
      {def.help && (
        <p id={`${id}-help`} className="text-[14px] text-ink-2 mt-1.5 leading-[1.45]">
          {def.help}
        </p>
      )}
    </div>
  );
}

export const IMPROVEMENT_COSTS: FieldDef[] = [
  { key: "setup", label: "One-time cost of the change", unit: "dollars", max: 1_000_000, optional: true, example: "300", help: "Blank counts as zero." },
  { key: "monthly", label: "Monthly cost of the change", unit: "dollars", max: 100_000, optional: true, example: "0", help: "Blank counts as zero." },
];

/** null until the visitor enters how much they think would improve. */
export function improvementFrom(fields: Fields): Improvement | null {
  const percent = fields.num("improve");
  return percent === null ? null : { percent, setupCost: fields.num("setup") ?? 0, monthlyCost: fields.num("monthly") ?? 0 };
}

export function Figure({ label, value, big = false }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="border-t border-line pt-4">
      <dt className="text-[15px] text-ink-2">{label}</dt>
      <dd className={`tabular mt-1 ${big ? "h-hero text-[48px] sm:text-[60px] leading-none break-words" : "headline text-[32px]"}`}>{value}</dd>
    </div>
  );
}

/** The two-column "if it goes as you expect / half as well" comparison. */
export function ScenarioTable({ scenarios, improvement, caption }: { scenarios: Scenarios; improvement: Improvement; caption: string }) {
  const cols = [scenarios.half, scenarios.full];
  const rows: [string, (p: Scenarios["full"]) => string][] = [
    ["Benefit a month, after the monthly cost", (p) => dollars(p.net)],
    ["Time to earn back the one-time cost", (p) => paybackText(p, improvement.setupCost)],
    ["First 12 months, after all costs", (p) => dollars(p.firstYear)],
  ];
  const pct = (n: number) => `${n.toLocaleString("en-CA", { maximumFractionDigits: 1 })}%`;
  return (
    <table className="w-full table-fixed text-left border-collapse text-[15px]">
      <caption className="text-left text-[17px] font-semibold pb-3">{caption}</caption>
      <thead>
        <tr className="border-b border-line align-bottom text-[13px] text-ink-2">
          <th scope="col" className="py-2 pr-3 font-semibold">
            <span className="sr-only">Result</span>
          </th>
          <th scope="col" className="py-2 pr-3 font-semibold">Half as well ({pct(improvement.percent / 2)})</th>
          <th scope="col" className="py-2 font-semibold">As you expect ({pct(improvement.percent)})</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, get]) => (
          <tr key={label} className="border-b border-line align-top">
            <th scope="row" className="py-3 pr-3 font-normal text-ink-2 leading-[1.4]">{label}</th>
            {cols.map((p, i) => (
              <td key={i} className="py-3 pr-3 font-semibold tabular leading-[1.4] break-words">{get(p)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Form on the left, results on the right (stacked on phones). Results are announced politely as they change. */
export function CalculatorShell({ fields, form, results }: { fields: Fields; form: ReactNode; results: ReactNode | null }) {
  const waiting = fields.hasErrors
    ? "Fix the marked numbers to see a result."
    : `Still needed: ${fields.missing.map((f) => f.label.toLowerCase()).join("; ")}.`;
  return (
    <div className="max-w-[1120px] mx-auto grid lg:grid-cols-2 gap-3 items-start">
      <form className="rounded-[28px] bg-white p-7 sm:p-10 min-w-0" onSubmit={(e) => e.preventDefault()} noValidate>
        {form}
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="pill pill-ghost" onClick={fields.fillExample}>
            Fill in an example
          </button>
          <button type="button" className="pill demo-quiet" onClick={fields.clear}>
            Clear
          </button>
        </div>
        <p className="text-[14px] text-ink-2 mt-4 leading-[1.45]">
          The example numbers are made up to show how it works. They aren&apos;t averages. Nothing you type here is saved or
          sent.
        </p>
      </form>
      <section aria-label="Results" aria-live="polite" className="rounded-[28px] bg-white p-7 sm:p-10 min-w-0 lg:sticky lg:top-20" data-testid="calc-results">
        <h2 className="headline text-[32px] md:text-[36px]">Your estimate</h2>
        {results ?? <p className="text-[17px] text-ink-2 mt-4 leading-[1.5]">{waiting}</p>}
      </section>
    </div>
  );
}
