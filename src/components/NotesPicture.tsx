/** Notes beside a draft that a person has corrected. Sits below the fold on the HVAC page. */
export default function NotesPicture() {
  return (
    <figure>
      <picture>
        <source media="(max-width: 700px)" srcSet="/contractors/notes-phone-750.webp 750w, /contractors/notes-phone-1200.webp 1200w" sizes="100vw" width={1200} height={1200} />
        <img
          src="/contractors/notes-wide-1440.webp"
          srcSet="/contractors/notes-wide-1440.webp 1440w, /contractors/notes-wide-2200.webp 2200w"
          sizes="100vw"
          width={2880}
          height={1200}
          loading="lazy"
          alt="A technician's typed notes beside a draft summary. A person has underlined the note that the blower is louder than last year, and added it to the draft in red pencil. At the bottom of the draft it says: check before sending."
          className="block w-full h-auto max-h-[760px] object-cover"
        />
      </picture>
      <figcaption className="wrap pt-3 text-[15px] leading-[1.45] text-ink-2">
        Example with made-up details. The draft missed the louder blower, and the person checking it added it. Drafts can go wrong in other ways too, so someone reads every one.
      </figcaption>
    </figure>
  );
}
