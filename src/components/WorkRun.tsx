"use client";

import { useEffect, useId, useRef, useState } from "react";
import { DEMO_LABEL, type Scenario } from "@/data/demos";
import type { DemoKind } from "@/lib/lifecycle";

/**
 * One piece of work, from what came in to a person's decision. Fixed fictional content: it calls nothing, sends
 * nothing and stores nothing. Choosing a finding shows the words it came from.
 */
export default function WorkRun({ items, kind = "illustrative" }: { items: Scenario[]; kind?: Exclude<DemoKind, "none"> }) {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(items[0].found[0].f);
  const [verdict, setVerdict] = useState<"approve" | "hold" | null>(null);
  const id = useId();
  // The decision buttons are replaced after a choice, so focus moves to whatever took their place.
  const decided = useRef(false);
  const again = useRef<HTMLButtonElement>(null);
  const approve = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!decided.current) return;
    decided.current = false;
    (verdict ? again : approve).current?.focus({ preventScroll: true });
  }, [verdict]);
  const decide = (v: "approve" | "hold" | null) => {
    decided.current = true;
    setVerdict(v);
  };
  const s = items[index];
  const label = DEMO_LABEL[kind];

  const choose = (i: number) => {
    setIndex(i);
    setActive(items[i].found[0].f);
    setVerdict(null);
  };

  return (
    <div>
      {items.length > 1 && (
        <div role="group" aria-label="Choose an example" className="stage-head flex flex-wrap gap-2.5 mb-6">
          {items.map((it, i) => (
            <button key={it.id} type="button" className="stage-tab" aria-pressed={i === index} onClick={() => choose(i)}>
              {it.tab}
            </button>
          ))}
        </div>
      )}
      <div className="desk" data-testid="work-run">
        <section className="desk-col" aria-labelledby={`${id}-in`}>
          <h3 id={`${id}-in`} className="text-[17px] font-semibold">What came in</h3>
          <p className="mt-1 text-[14px] text-ink-2 leading-[1.45]">
            {s.source.kind}. {s.source.from}. {s.source.when.replace(/\.$/, "")}.
          </p>
          <div className="mt-5 space-y-3 text-[17px] leading-[1.65]">
            {s.source.body.map((line, i) => (
              <p key={i}>
                {line.map((part, j) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <mark key={j} className="src" data-on={part.f === active}>
                      {part.t}
                    </mark>
                  ),
                )}
              </p>
            ))}
          </div>
        </section>

        <section className="desk-col" aria-labelledby={`${id}-found`}>
          <h3 id={`${id}-found`} className="text-[17px] font-semibold">What it picks out</h3>
          <p className="mt-1 text-[14px] text-ink-2 leading-[1.45]">Choose one to see the words it came from.</p>
          <ul className="mt-4 space-y-1">
            {s.found.map((x) => (
              <li key={x.f}>
                <button type="button" className="pick" aria-pressed={x.f === active} onClick={() => setActive(x.f)}>
                  <span className="block text-[14px] text-ink-2">{x.label}</span>
                  <span className="block text-[17px] font-medium leading-[1.35] mt-0.5">{x.value}</span>
                </button>
              </li>
            ))}
          </ul>
          {s.unsure && <p className="mt-4 pt-4 border-t border-line text-[15px] leading-[1.5] text-ink-2">{s.unsure}</p>}
        </section>

        <section className="desk-col" aria-labelledby={`${id}-out`}>
          <h3 id={`${id}-out`} className="text-[17px] font-semibold">{s.output.title}</h3>
          <div className="mt-5 space-y-3 text-[17px] leading-[1.55]">
            {s.output.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <div role="status" aria-live="polite">
              {verdict && (
                <p key={`${s.id}-${verdict}`} className="verdict text-[17px] font-semibold leading-[1.4]" data-testid="verdict">
                  {s[verdict].done}
                </p>
              )}
            </div>
            {verdict ? (
              <button ref={again} type="button" className="mt-4 min-h-11 text-[15px] font-medium underline underline-offset-4 hover:text-red cursor-pointer" onClick={() => decide(null)}>
                Decide again
              </button>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                <button ref={approve} type="button" className="pill pill-red" onClick={() => decide("approve")}>
                  {s.approve.label}
                </button>
                <button type="button" className="pill demo-quiet" onClick={() => decide("hold")}>
                  {s.hold.label}
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
      <p className="mt-4 text-[15px] leading-[1.5] text-white">
        <strong className="font-semibold">{label.name}.</strong> {label.note}
      </p>
    </div>
  );
}
