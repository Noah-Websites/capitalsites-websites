import { steps } from "@/data/automation";

/** The three steps, in order. Short on Home, in full on How it works. */
export default function Steps({ full = false }: { full?: boolean }) {
  return (
    <ol className="grid gap-x-12 gap-y-14 text-left md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span aria-hidden className="block font-[family-name:var(--font-display)] text-[72px] font-bold leading-none tracking-[-0.05em] md:text-[104px]">{i + 1}</span>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-[26px] font-bold tracking-[-0.025em] md:text-[30px]">{s.title}</h3>
          <p className="mt-2 text-[19px] leading-[1.45]">{s.short}</p>
          {full && <p className="mt-3 text-[17px] leading-[1.5] text-ink-2">{s.more}</p>}
        </li>
      ))}
    </ol>
  );
}
