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
          alt="Three sheets on a wire. A service request: details complete. A bill and order: totals match. A second service request has a red clip and asks: which address?"
          className="block w-full h-auto max-h-[760px] object-cover min-[701px]:aspect-[2.65] min-[701px]:object-[50%_40%]"
        />
      </picture>
      <figcaption className="wrap pt-3 text-[14px] leading-[1.45] text-ink-2">Example with made-up details. It compares the total on the bill with the total on the order. It doesn&apos;t check each line, and a person decides what to pay.</figcaption>
    </figure>
  );
}
