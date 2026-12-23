import type { Painting } from "@/components/SeriesGallery";
import type { CarouselItem } from "@/components/ArtworkCarousel";
import { homeCarousel } from "@/data/home-carousel";
import { paintingAlt, paintingId } from "@/lib/painting-utils";
import returning from "@/data/paintings/returning.json";
import landscapes from "@/data/paintings/landscapes.json";
import homePortraits from "@/data/paintings/home-portraits.json";
import paris from "@/data/paintings/paris.json";
import dancers from "@/data/paintings/dancers.json";
import portraits from "@/data/paintings/portraits.json";

// Each series' data file and the page that shows it.
const series: { href: string; paintings: Painting[] }[] = [
  { href: "/work/returning", paintings: returning as Painting[] },
  { href: "/work/landscapes", paintings: landscapes as Painting[] },
  { href: "/work/home-portraits", paintings: homePortraits as Painting[] },
  { href: "/work/paris", paintings: paris as Painting[] },
  { href: "/work/dancers", paintings: dancers as Painting[] },
  { href: "/work/figure-portrait", paintings: portraits as Painting[] },
];

/**
 * Finds a painting by exact title or image path, with the page that shows it.
 * Throws if none or several match, naming `usedIn` so a typo stops the build.
 */
export function findPainting(entry: string, usedIn = "data/home-carousel.ts") {
  const matches = series.flatMap((s) =>
    s.paintings
      .filter((p) => p.title === entry || p.src === entry)
      .map((painting) => ({ painting, href: s.href }))
  );
  if (matches.length === 1) return matches[0];
  throw new Error(
    matches.length === 0
      ? `${usedIn}: no painting titled "${entry}". Check the spelling.`
      : `${usedIn}: several paintings are titled "${entry}". Use its image path instead.`
  );
}

/** The painting on its series page, e.g. /work/landscapes#pacific-shore */
export function paintingHref({ painting, href }: ReturnType<typeof findPainting>) {
  return `${href}#${paintingId(painting)}`;
}

/** "Acrylic on Canvas · 40″ × 30″ · 2011" */
export function paintingDetails(p: Painting) {
  const size = p.width && p.height ? `${p.width}″ × ${p.height}″` : null;
  return [p.medium, size, p.year].filter(Boolean).join(" · ");
}

export function getHomeCarouselItems(): CarouselItem[] {
  return homeCarousel.map((entry) => {
    const found = findPainting(entry);
    return {
      src: found.painting.src,
      alt: paintingAlt(found.painting),
      href: paintingHref(found),
    };
  });
}
