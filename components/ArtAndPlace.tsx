import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

type Shot = { src: string; width: number; height: number; alt: string };

// Two larger images over three supporting ones. Within a row, each image's
// width follows its proportions, so all share one height and none is cropped.
const rows: Shot[][] = [
  [
    {
      src: "/art-and-place/desert-sunset-mid-century-home.webp",
      width: 1447,
      height: 1087,
      alt: "Desert Sunset, a landscape painting by Michelle R. Wilson, visualised above a walnut credenza in a sunlit mid-century modern home with floor-to-ceiling windows facing the desert",
    },
    {
      src: "/art-and-place/quiet-hour-paris-hospitality.webp",
      width: 1122,
      height: 1402,
      alt: "Quiet Hour, a night-time Paris street painting by Michelle R. Wilson, visualised in an intimate hotel lounge with velvet seating and warm lamplight",
    },
  ],
  [
    {
      src: "/art-and-place/figure-painting-retreat-residence.webp",
      width: 1536,
      height: 1024,
      alt: "A sepia figure painting by Michelle R. Wilson, visualised above a wooden bench in a warm, minimalist retreat-inspired residence",
    },
    {
      src: "/art-and-place/backstage-1-parisian-living-room.webp",
      width: 1536,
      height: 1024,
      alt: "Backstage 1, a ballet painting by Michelle R. Wilson, visualised above the marble fireplace of an elegant Parisian living room with muted olive-grey walls",
    },
    {
      src: "/art-and-place/calla-lilies-executive-office.webp",
      width: 1536,
      height: 1024,
      alt: "A calla lily painting by Michelle R. Wilson, visualised behind the desk of a contemporary, moody executive office",
    },
  ],
];

export default function ArtAndPlace() {
  return (
    <section aria-labelledby="art-and-place-heading" className="pb-24 md:pb-32">
      <div className="px-6 max-w-xl mx-auto">
        <div className="border-t border-muted pt-14 md:pt-20 text-center">
          <h2
            id="art-and-place-heading"
            className="font-serif font-light text-3xl md:text-4xl leading-tight tracking-tight text-foreground"
          >
            Art &amp; Place
          </h2>
          <p className="mt-3 font-serif italic font-light text-lg md:text-xl text-accent">
            In dialogue with the spaces we inhabit.
          </p>
        </div>
      </div>

      <div className="mt-12 md:mt-16 mx-auto max-w-7xl px-6 md:px-10 lg:px-16 flex flex-col gap-4 md:gap-5">
        {rows.map((row, r) => {
          const total = row.reduce((sum, s) => sum + s.width / s.height, 0);
          return (
            <div key={r} className="flex flex-col md:flex-row gap-4 md:gap-5">
              {row.map((shot) => {
                const ratio = shot.width / shot.height;
                return (
                  <div
                    key={shot.src}
                    className="md:[flex:var(--ratio)_1_0%]"
                    style={{ "--ratio": ratio } as CSSProperties}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes={`(min-width: 768px) ${Math.ceil((ratio / total) * 100)}vw, 100vw`}
                      className="block w-full h-auto"
                    />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="mt-14 md:mt-20 px-6 max-w-2xl mx-auto text-center">
        <p className="font-serif font-light text-2xl md:text-3xl leading-snug text-foreground text-balance">
          Welcoming commissions and creative collaborations within residential,
          commercial and public spaces.
        </p>
        <Link
          href="/inquiries"
          className="inline-block mt-10 px-8 py-3 bg-foreground text-background font-sans font-light text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-200"
        >
          Let&rsquo;s Create Together →
        </Link>
      </div>
    </section>
  );
}
