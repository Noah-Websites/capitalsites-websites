/** The home page picture. One file for wide screens and one for phones; the label is real text. */
export default function JobSheets() {
  return (
    <figure>
      <picture>
        <source media="(max-width: 700px)" srcSet="/contractors/job-sheets-phone-750.webp 750w, /contractors/job-sheets-phone-1200.webp 1200w" sizes="100vw" width={1200} height={960} />
        <img
          src="/contractors/job-sheets-wide-1440.webp"
          srcSet="/contractors/job-sheets-wide-1440.webp 1440w, /contractors/job-sheets-wide-2200.webp 2200w"
          sizes="100vw"
          width={2880}
          height={1280}
          fetchPriority="high"
          alt="Three job sheets hanging side by side. Service notes: summary drafted. Supplier bill: matches order. The third is held by a red clip. Two addresses: needs you."
          className="block w-full h-auto max-h-[760px] object-cover"
        />
      </picture>
      <figcaption className="wrap pt-3 text-[14px] leading-[1.45] text-ink-2">Example with made-up details. Bill totals are compared with order totals, and anything unclear waits for a person.</figcaption>
    </figure>
  );
}
