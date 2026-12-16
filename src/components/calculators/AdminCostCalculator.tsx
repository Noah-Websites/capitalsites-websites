"use client";

import { adminCost, amount, dollars } from "@/lib/calculators";
import { CalculatorShell, Figure, IMPROVEMENT_COSTS, improvementFrom, NumberField, ScenarioTable, useFields, type FieldDef } from "./fields";

const TASKS: FieldDef[] = [
  { key: "messages", label: "Answering calls, emails and messages", unit: "hours", max: 168, example: "4" },
  { key: "scheduling", label: "Booking and moving appointments", unit: "hours", max: 168, example: "2" },
  { key: "quotes", label: "Writing and chasing quotes", unit: "hours", max: 168, example: "3" },
  { key: "paperwork", label: "Invoices, records and retyping", unit: "hours", max: 168, example: "2" },
];
const RATE: FieldDef[] = [
  {
    key: "rate",
    label: "What an hour of that time is worth",
    unit: "dollars",
    max: 10_000,
    example: "40",
    help: "For staff, use the full hourly cost. For yourself, use what you'd earn doing paid work in that hour.",
  },
  { key: "weeks", label: "Weeks worked in a year", unit: "weeks", max: 52, example: "48", help: "Starts at 48. Change it if you close for a season." },
];
const IMPROVE: FieldDef = {
  key: "improve",
  label: "Share of that time you think you could save",
  unit: "%",
  max: 100,
  optional: true,
  example: "25",
  help: "Your own guess. Start low: some admin can't be removed.",
};
const ALL = [...TASKS, ...RATE, IMPROVE, ...IMPROVEMENT_COSTS];
const START = { weeks: "48" };

export default function AdminCostCalculator() {
  const f = useFields(ALL, START);
  const total = TASKS.reduce((sum, t) => sum + (f.num(t.key) ?? 0), 0);
  const tooManyHours = total > 168;
  const ready = !f.hasErrors && f.missing.length === 0 && !tooManyHours;
  const improvement = improvementFrom(f);
  const r = ready
    ? adminCost({ hoursPerWeek: TASKS.map((t) => f.num(t.key)!), hourValue: f.num("rate")!, weeksPerYear: f.num("weeks")!, improvement })
    : null;

  return (
    <CalculatorShell
      fields={f}
      form={
        <>
          <fieldset>
            <legend className="text-[21px] font-semibold tracking-[-0.015em]">Hours in a normal week</legend>
            <p className="text-[15px] text-ink-2 mt-1 leading-[1.45]">Count everyone who does it. Enter 0 for anything you don&apos;t do.</p>
            <div className="mt-5 space-y-5">
              {TASKS.map((d) => (
                <NumberField key={d.key} def={d} fields={f} />
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-10">
            <legend className="text-[21px] font-semibold tracking-[-0.015em]">What the time is worth</legend>
            <div className="mt-5 space-y-5">
              {RATE.map((d) => (
                <NumberField key={d.key} def={d} fields={f} />
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-10">
            <legend className="text-[21px] font-semibold tracking-[-0.015em]">If you changed something</legend>
            <p className="text-[15px] text-ink-2 mt-1 leading-[1.45]">Skip this part to see only today&apos;s cost.</p>
            <div className="mt-5 space-y-5">
              {[IMPROVE, ...IMPROVEMENT_COSTS].map((d) => (
                <NumberField key={d.key} def={d} fields={f} />
              ))}
            </div>
          </fieldset>
        </>
      }
      results={
        tooManyHours && !f.hasErrors ? (
          <p className="text-[17px] mt-4 leading-[1.5] font-semibold">
            That adds up to more than 168 hours, which is a whole week. For a team, work out one person at a time.
          </p>
        ) : r ? (
          <>
            <dl className="mt-6 space-y-5">
              <Figure big label="Cost of admin time in a year" value={dollars(r.costPerYear)} />
              <div className="grid grid-cols-2 gap-5">
                <Figure label="A month" value={dollars(r.costPerMonth)} />
                <Figure label="Hours a year" value={amount(r.hoursPerYear)} />
              </div>
            </dl>
            {r.scenarios && improvement && (
              <div className="mt-8">
                <ScenarioTable scenarios={r.scenarios} improvement={improvement} caption="If you made the change" />
              </div>
            )}
            <p className="text-[14px] text-ink-2 mt-6 leading-[1.5]">
              An estimate from your own numbers, not a promise. Saved time is only worth money if it goes into paid work or
              fewer paid hours.
            </p>
          </>
        ) : null
      }
    />
  );
}
