// Collector Reflections: every story on /collector-reflections, and the
// excerpts shown elsewhere on the site, come from this one list.
//
// To add a reflection, add an entry below (newest last, or wherever it
// should sit on the page). Use the collector's own words only. A story
// remembered by the artist without the collector's words is an
// "artist-recollection": it is labelled as such, never shown as a quote.
//
// Nothing appears anywhere until `published` is true. Set it only once
// the collector has confirmed permission for their words, the images and
// the attribution.

export type ReflectionImage = {
  src: string;
  alt: string;
  /** Pixel size of the image file, so it shows at its full proportions. */
  width: number;
  height: number;
};

/** Places outside /collector-reflections where an excerpt can appear. */
export type ReflectionPlacement =
  | "home"
  | "commissions"
  | "original-paintings"
  | "collaborations"
  | "art-rental";

export type CollectorReflection = {
  /** Anchor on the page: /collector-reflections#<id> */
  id: string;
  title: string;
  /** What the work was, e.g. "Private commission inspired by a memory of Florence". */
  context: string;
  attribution: string;
  /** "purchase" is an existing painting bought; only these appear on Original Paintings. */
  kind: "commission" | "purchase" | "artist-recollection";
  /** Width × height, as elsewhere on the site, e.g. "Acrylic on canvas · 70 × 30 in. · 2026" */
  artworkDetails?: string;
  /** The artwork's place in the portfolio, if it has one. */
  portfolioHref?: string;
  images: ReflectionImage[];
  pullQuote: string;
  /** The full reflection, one string per paragraph, as approved. */
  reflection: string[];
  /** Excerpt placements beyond the Collector Reflections page. */
  featuredOn?: ReflectionPlacement[];
  published: boolean;
};

const reflections: CollectorReflection[] = [
  {
    id: "where-the-light-returns",
    title: "Where the Light Returns",
    context: "Private commission inspired by a memory of Florence",
    attribution: "Ray & Connie Kastning",
    kind: "commission",
    artworkDetails: "Acrylic on canvas · 70 × 30 in. · 2026",
    portfolioHref: "/work/landscapes#where-the-light-returns",
    images: [
      {
        src: "/work/landscapes/where-the-light-returns.webp",
        alt: "Where the Light Returns, a panoramic acrylic painting by Michelle R. Wilson of the Arno in Florence at golden hour, its bridges and riverside buildings reflected in still water beneath a soft blue sky",
        width: 2000,
        height: 991,
      },
    ],
    pullQuote:
      "What started as a quiet photo from our travels is now the soul of our new dining room.",
    reflection: [
      "“Where to begin?",
      "We are mature seniors nearing the end of our travelling years. We recently purchased a second home, and my husband wanted all new art and furnishings for a more modern, traditional home.",
      "I met with Michelle and her husband in Vancouver just over a year ago. Keep in mind that we had never seen any of her work, but I commissioned her to do a piece for our new home, which ended up being for our dining room.",
      "Now, fast-forward to our grateful hearts.",
      "Ray and Connie Kastning want to thank you, Michelle Wilson Art, for bringing our photo to life. What started as a quiet photo from our travels is now the soul of our new dining room.",
      "It is said, ‘A photograph holds a second in time; a painting holds how it felt.’",
      "Having this piece in our dining room anchors our new home in a memory my husband and I love, while honouring your hands, your heart and your spirit that brought it to life and translated it into a centrepiece. A true artist.",
      "As mature seniors, we want our dining room to feel relaxed and unhurried, the kind of place where good food and conversation linger, stories travel, and time seems to slow down.",
      "Having your painting of our moment in Florence as a centrepiece brings that exact spirit into our home.",
      "Thank you so much for capturing a memory that means so much to us. We know it will inspire countless wonderful evenings around our table for years to come.",
      "You far exceeded our expectations.”",
    ],
    featuredOn: ["home", "commissions"],
    published: true,
  },
  {
    // Historical portraits: shown on Collector Reflections only, never as an
    // invitation for new portrait commissions (no featuredOn placements).
    // Michelle confirmed the two portraits; Marnie approved her words.
    id: "two-portraits",
    title: "Two portraits, a lifetime of memories",
    context: "Private portrait commissions",
    attribution: "Marnie",
    kind: "commission",
    images: [
      {
        src: "/work/portraits/private-commission-3.webp",
        alt: "A sepia portrait by Michelle R. Wilson of a smiling two-year-old boy with curly hair",
        width: 1204,
        height: 1442,
      },
      {
        src: "/work/portraits/private-commission-4.webp",
        alt: "A sepia portrait by Michelle R. Wilson of a two-year-old boy with his head tilted, smiling against a dark background",
        width: 1206,
        height: 1449,
      },
    ],
    pullQuote:
      "These portraits are so much more than beautiful pieces of art to me. They are precious memories preserved on canvas, and I will cherish them for the rest of my life.",
    reflection: [
      "“About 20 years ago, Michelle painted two portraits of my boys when they were just two years old. When I first received them, I was overcome with emotion and had tears in my eyes. They were absolutely beautiful and captured my boys so perfectly.",
      "To this day, these portraits remain two of my most treasured possessions. I look at them every day and am transported back to those precious years when my boys were little. Michelle captured every detail with such incredible skill and care, right down to the sparkle in their eyes. Their likeness was remarkable, and she somehow managed to capture not only their sweet little faces but also the essence of who they were at that age.",
      "These portraits are so much more than beautiful pieces of art to me. They are precious memories preserved on canvas, and I will cherish them for the rest of my life. I am forever grateful to Michelle for creating something so meaningful and timeless.”",
    ],
    published: true,
  },
];

export const publishedReflections = reflections.filter((r) => r.published);

/** Published reflections chosen for a page, in list order. */
export function reflectionsFor(placement: ReflectionPlacement) {
  return publishedReflections.filter(
    (r) =>
      r.featuredOn?.includes(placement) &&
      // Original Paintings is about buying existing work: purchase stories only.
      (placement !== "original-paintings" || r.kind === "purchase")
  );
}

/** Link to a published reflection, or null while it is unpublished. */
export function reflectionHref(id: string) {
  return publishedReflections.some((r) => r.id === id)
    ? `/collector-reflections#${id}`
    : null;
}
