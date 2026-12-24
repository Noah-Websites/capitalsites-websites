import data from "./founder.json";

/**
 * What the About page says about Noah beyond the short introduction. Every value comes from Noah; until one is
 * given it stays empty, and the page leaves that part out. scripts/check-site.mjs refuses placeholder text.
 */
export type Founder = {
  /** A file in public/, with its real pixel size. */
  photo: { src: string; width: number; height: number; alt: string } | null;
  /** One string per paragraph, in Noah's own words. */
  background: string[];
  /** A page on our own Calendly account. The label says what is booked, the note what to expect. */
  booking: { url: string; label: string; note: string } | null;
};

export const founder: Founder = data;
