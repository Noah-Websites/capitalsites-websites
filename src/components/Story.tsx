"use client";

import { useEffect, useRef, useState } from "react";
import { story } from "@/data/automation";

/** The pictures of the home page: a technician's note, the quote list and the decision. Drawn in code, all made up. */

export function ExampleLabel({ children = "Example with made-up details." }: { children?: string }) {
  return <figcaption className="text-balance mt-7 text-[15px] leading-[1.45] text-ink-2 [.on-dark_&]:text-night-muted">{children}</figcaption>;
}

/** A phone, cut off by the bottom of the screen. */
export function NotePhone() {
  return (
    <div className="phone" role="group" aria-label="Technician's note on a phone">
      <div className="phone-screen text-left">
        <p className="text-[15px] font-medium text-ink-2">Job note, {story.day}</p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-[30px] font-bold leading-[1.1] tracking-[-0.025em]">{story.customer}</p>
        <p className="mt-4 text-[21px] leading-[1.5] tracking-[-0.01em]">
          {story.note.map((n) => (n.mark ? <mark key={n.text} className={n.mark === "heater" ? "spot" : "spot spot-2"}>{n.text}</mark> : <span key={n.text}>{n.text}</span>))}
        </p>
      </div>
    </div>
  );
}

export function QuoteList() {
  return (
    <div className="panel mx-auto max-w-[820px] text-left">
      <p className="font-[family-name:var(--font-display)] text-[26px] font-bold tracking-[-0.025em] md:text-[34px]">To quote</p>
      <ul className="mt-5 md:mt-7">
        {story.list.map((x) => (
          <li key={x.job} className="grid gap-x-8 gap-y-1 border-t border-line py-5 md:grid-cols-[1fr_1.1fr] md:items-baseline md:py-7">
            <p className="flex items-baseline gap-3 text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] md:text-[25px]">
              <span aria-hidden className={`size-2.5 flex-none -translate-y-0.5 rounded-full ${x.first ? "bg-red" : "bg-line"}`} />
              {x.job}
            </p>
            <p className="pl-[22px] text-[17px] leading-[1.45] text-ink-2 md:pl-0">
              “{x.quote}”<span className="block">{x.from}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The decision. The buttons work, so a visitor can make it. Nothing is sent or saved. */
export function Approve() {
  const [done, setDone] = useState<"yes" | "no" | null>(null);
  const moved = useRef(false);
  const again = useRef<HTMLButtonElement>(null);
  const yes = useRef<HTMLButtonElement>(null);
  // The buttons are replaced after a choice, so focus follows to what took their place.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (done ? again : yes).current?.focus({ preventScroll: true });
  }, [done]);
  const choose = (v: "yes" | "no" | null) => {
    moved.current = true;
    setDone(v);
  };
  const x = story.list[0];
  return (
    <div className="panel mx-auto max-w-[560px] text-left">
      <p className="text-[17px] text-ink-2">{x.from}</p>
      <p className="mt-1 font-[family-name:var(--font-display)] text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink md:text-[42px]">{x.job}</p>
      <p className="mt-5 text-[19px] leading-[1.45] text-ink-2">“{x.quote}”</p>
      <div className="mt-8 min-h-[116px] sm:min-h-[60px]">
        {/* Always on the page, so a screen reader hears it change. */}
        <p role="status" data-testid="decision" className={done ? "mb-1 text-[21px] font-semibold tracking-[-0.015em] text-ink" : "sr-only"}>
          {done === "yes" ? "Approved. You set the price." : done === "no" ? "Not quoted for now." : ""}
        </p>
        {done ? (
          <div>
            <button ref={again} type="button" onClick={() => choose(null)} className="min-h-11 text-[17px] text-ink underline underline-offset-4">
              Start again
            </button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
            <button ref={yes} type="button" onClick={() => choose("yes")} className="pill pill-red w-full">
              Approve for quoting
            </button>
            <button type="button" onClick={() => choose("no")} className="pill pill-quiet w-full">
              Not now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
