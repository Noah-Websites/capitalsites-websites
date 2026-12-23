import type { ReactNode } from "react";

/** A clipped sheet of paper, like the ones in the page pictures. A red clip means a person still has to decide. */
export default function Sheet({ title, waiting, children }: { title: string; waiting?: string; children: ReactNode }) {
  return (
    <div className="sheet" data-waiting={waiting ? "true" : undefined}>
      <span className="sheet-clip" aria-hidden />
      <p className="font-[family-name:var(--font-display)] text-[20px] font-semibold tracking-[-0.02em]">{title}</p>
      <div className="mt-3 border-t border-line pt-3 text-[16px] leading-[1.5]">{children}</div>
      {waiting && <p className="mt-4 text-[16px] font-semibold text-red">{waiting}</p>}
    </div>
  );
}

/** Label and value lines on a sheet. */
export function SheetRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl>
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] gap-x-4 py-1.5">
          <dt className="text-ink-2">{k}</dt>
          <dd className="font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** What a customer reads before agreeing to anything. A made-up scope for one of the six jobs. */
export function ScopeSheet() {
  return (
    <figure>
      <Sheet title="Scope: service notes into summaries">
        <SheetRows
          rows={[
            ["It will", "Turn typed visit notes into a draft summary for the customer"],
            ["It won't", "Add a diagnosis, a price or a safety statement, or send anything"],
            ["It may read", "The visit notes and the customer's name"],
            ["Approved by", "Your office manager, one draft at a time"],
            ["Tested on", "Visits you choose, including the awkward ones"],
            ["Switched off by", "You, at any time, with written steps"],
            ["Price", "Your quote and an estimate of running costs"],
          ]}
        />
      </Sheet>
      <figcaption className="mt-4 text-[15px] leading-[1.45] text-ink-2">Made-up example. Yours would be written for your job.</figcaption>
    </figure>
  );
}
