export type StudioNote = {
  slug: string;
  title: string;
  /** Trailing part of the title to italicize (e.g. a series title). */
  titleEmphasis?: string;
  /** Original publication date, ISO format (YYYY-MM-DD). */
  published: string;
  /** Human-readable original publication date. */
  publishedLabel: string;
  /** Optional revision note, e.g. "November 2026". */
  revisedLabel?: string;
  /** ISO date used for machine-readable revision metadata. */
  revised?: string;
  excerpt: string;
  image?: { src: string; alt: string };
};

// Newest first: this order is the order on the Studio Notes page.
export const studioNotes: StudioNote[] = [
  {
    slug: "in-the-quiet-of-winter",
    title: "In the Quiet of Winter",
    published: "2026-12-22",
    publishedLabel: "December 22, 2026",
    excerpt: "A reflection on time, nature and creativity.",
    image: {
      src: "/work/returning/threshold.webp",
      alt: "Threshold, an acrylic painting by Michelle R. Wilson of a timber-clad pavilion with white lounge seating opening onto a pale terrace and pool, framed by tall evergreens under a soft grey sky",
    },
  },
  {
    slug: "on-beginning-returning",
    title: "On Beginning Returning",
    titleEmphasis: "Returning",
    published: "2026-05-15",
    publishedLabel: "May 15, 2026",
    revised: "2026-11",
    revisedLabel: "November 2026",
    excerpt:
      "What began with a single painting slowly became the beginning of a series.",
    image: {
      src: "/work/returning/held.webp",
      alt: "Held, acrylic on canvas, the first painting in the Returning series by Michelle R. Wilson",
    },
  },
];

export function getStudioNote(slug: string) {
  return studioNotes.find((n) => n.slug === slug);
}
