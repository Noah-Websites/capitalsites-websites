import type { ReactNode } from "react";

/** One small picture for each office job, drawn in code. Every name and number is made up; the page says so. */

function Rows({ rows }: { rows: [string, string, boolean?][] }) {
  return (
    <dl>
      {rows.map(([k, v, red]) => (
        <div key={k} className="flex items-baseline justify-between gap-5 border-t border-line py-3.5 first:border-t-0">
          <dt className="text-[17px] text-ink-2">{k}</dt>
          <dd className={`text-right text-[19px] font-semibold tracking-[-0.015em] ${red ? "text-red" : ""}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const pictures: Record<string, ReactNode> = {
  quotes: (
    <>
      <p className="text-[19px] leading-[1.5] text-ink-2">
        “No leaks. <span className="spot">Water heater is rusting at the base.</span>”
      </p>
      <p className="mt-5 border-t border-line pt-5 text-[21px] font-semibold tracking-[-0.02em]">To quote: replace water heater</p>
    </>
  ),
  notes: (
    <>
      <p className="text-[19px] leading-[1.5] text-ink-2">“cleaned burners, chgd filter, hum pad scaled”</p>
      <p className="mt-5 border-t border-line pt-5 text-[19px] leading-[1.5]">We cleaned the burners and changed your filter. The humidifier pad has scale on it.</p>
    </>
  ),
  requests: <Rows rows={[["Customer", "Priya"], ["Job", "New deck boards"], ["When", "After 3 p.m."], ["Address", "Missing", true]]} />,
  bills: <Rows rows={[["Order", "348.04"], ["Bill", "390.98"], ["Difference", "42.94", true]]} />,
  warranty: <Rows rows={[["Okafor, furnace", "January 11"], ["Lee, heat pump", "January 19"], ["Serial number", "Missing", true]]} />,
  visits: <Rows rows={[["Singh", "Booked"], ["Marsh", "Booked"], ["Bouchard", "Not booked", true]]} />,
};

export default function ServicePicture({ id }: { id: string }) {
  return <div className="rounded-[20px] bg-white p-6 text-left text-ink shadow-[0_30px_60px_-40px_rgb(0_0_0/0.35)] md:p-8">{pictures[id]}</div>;
}
