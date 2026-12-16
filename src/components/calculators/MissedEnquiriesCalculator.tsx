"use client";

import { amount, dollars, missedEnquiries } from "@/lib/calculators";
import { CalculatorShell, Figure, IMPROVEMENT_COSTS, improvementFrom, NumberField, ScenarioTable, useFields, type FieldDef } from "./fields";

const ENQUIRIES: FieldDef[] = [
  { key: "enquiries", label: "Enquiries in a normal month", max: 100_000, example: "40", help: "Calls, texts, emails, forms and messages from possible customers." },
  {
    key: "missed",
    label: "Share that gets no reply, or one that's too late",
    unit: "%",
    max: 100,
    example: "20",
    help: "Not sure? Compare last week's missed calls and unread messages with the total.",
  },
  { key: "win", label: "Share of answered enquiries that become jobs", unit: "%", max: 100, example: "30" },
];
const JOBS: FieldDef[] = [
  { key: "job", label: "What an average job sells for", unit: "dollars", max: 10_000_000, example: "400" },
  {
    key: "margin",
    label: "Share left after the job's direct costs",
    unit: "%",
    max: 100,
    example: "40",
    help: "After materials, labour, fuel and fees for that job. Using the full price would overstate the loss.",
  },
];
const IMPROVE: FieldDef = {
  key: "improve",
  label: "Share of missed enquiries you think you could answer in time",
  unit: "%",
  max: 100,
  optional: true,
  example: "50",
  help: "Your own guess. Nobody catches all of them.",
};
const ALL = [...ENQUIRIES, ...JOBS, IMPROVE, ...IMPROVEMENT_COSTS];

export default function MissedEnquiriesCalculator() {
  const f = useFields(ALL);
  const ready = !f.hasErrors && f.missing.length === 0;
  const improvement = improvementFrom(f);
  const r = ready
    ? missedEnquiries({
        enquiriesPerMonth: f.num("enquiries")!,
        missedPercent: f.num("missed")!,
        winPercent: f.num("win")!,
        jobValue: f.num("job")!,
        marginPercent: f.num("margin")!,
        improvement,
      })
    : null;

  return (
    <CalculatorShell
      fields={f}
      form={
        <>
          <fieldset>
            <legend className="text-[21px] font-semibold tracking-[-0.015em]">Your enquiries</legend>
            <div className="mt-5 space-y-5">
              {ENQUIRIES.map((d) => (
                <NumberField key={d.key} def={d} fields={f} />
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-10">
            <legend className="text-[21px] font-semibold tracking-[-0.015em]">Your jobs</legend>
            <div className="mt-5 space-y-5">
              {JOBS.map((d) => (
                <NumberField key={d.key} def={d} fields={f} />
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-10">
            <legend className="text-[21px] font-semibold tracking-[-0.015em]">If you changed something</legend>
            <p className="text-[15px] text-ink-2 mt-1 leading-[1.45]">Skip this part to see only what&apos;s at stake today.</p>
            <div className="mt-5 space-y-5">
              {[IMPROVE, ...IMPROVEMENT_COSTS].map((d) => (
                <NumberField key={d.key} def={d} fields={f} />
              ))}
            </div>
          </fieldset>
        </>
      }
      results={
        r ? (
          <>
            <dl className="mt-6 space-y-5">
              <Figure big label="Possible loss a month, after job costs" value={dollars(r.contributionPerMonth)} />
              <div className="grid grid-cols-2 gap-5">
                <Figure label="Enquiries missed a month" value={amount(r.missed)} />
                <Figure label="Jobs that might be" value={amount(r.jobs)} />
              </div>
              <Figure label="Sales value of those jobs a month" value={dollars(r.salesPerMonth)} />
            </dl>
            {r.scenarios && improvement && (
              <div className="mt-8">
                <ScenarioTable scenarios={r.scenarios} improvement={improvement} caption="If you answered more of them" />
              </div>
            )}
            <p className="text-[14px] text-ink-2 mt-6 leading-[1.5]">
              An estimate from your own numbers, not a promise. It assumes missed enquiries would turn into jobs as often as
              the ones you answer, and that you have room to do the extra work.
            </p>
          </>
        ) : null
      }
    />
  );
}
