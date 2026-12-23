"use client";

import { useState } from "react";
import { adminCost, parseNumber } from "@/lib/calculators";

const WEEKS = 48;

/** Two numbers in, one yearly cost out. Example numbers to start with. Nothing is stored or sent. */
export default function OfficeCost() {
  const [hours, setHours] = useState("5");
  const [rate, setRate] = useState("30");
  const h = parseNumber(hours, 168);
  const r = parseNumber(rate, 1000);
  const year = h.ok && r.ok ? Math.round(adminCost({ hoursPerWeek: [h.value], hourValue: r.value, weeksPerYear: WEEKS, improvement: null }).costPerYear) : null;
  const field = (id: string, label: string, value: string, set: (v: string) => void, bad: boolean, max: number) => (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} type="text" inputMode="decimal" value={value} onChange={(e) => set(e.target.value)} className="field tabular text-[24px]! font-semibold" autoComplete="off" aria-invalid={bad || undefined} aria-describedby={bad ? `${id}-error` : undefined} />
      {bad && <p id={`${id}-error`} className="mt-1.5 text-[14px]">Use a number from 0 to {max}.</p>}
    </div>
  );
  return (
    <div className="rounded-[10px] bg-white p-7 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2 sm:items-end">
        {field("cost-hours", "Hours a week on one office job", hours, setHours, !h.ok, 168)}
        {field("cost-rate", "What that person’s hour costs you, in dollars", rate, setRate, !r.ok, 1000)}
      </div>
      <p role="status" className="mt-8 border-t border-line pt-6">
        <span className="block font-[family-name:var(--font-display)] text-[40px] md:text-[56px] font-bold leading-[1.05] tracking-[-0.03em] tabular" data-testid="office-cost">
          {year === null ? "Check the numbers above" : year.toLocaleString("en-CA")}
        </span>
        {year !== null && <span className="mt-1 block text-[17px] font-medium">dollars a year, over {WEEKS} working weeks</span>}
      </p>
      <p className="mt-3 text-[15px] leading-[1.5] text-ink-2">
        The first numbers are only an example, so change them to yours. This is what the work costs today. It isn&apos;t what you&apos;d save.
      </p>
    </div>
  );
}
