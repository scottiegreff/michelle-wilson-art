import Image from "next/image";
import type { CollectorReflection } from "@/data/collector-reflections";
import { bodyClass, eyebrowClass } from "@/lib/styles";

/** One full story on /collector-reflections, anchored at #<id>. */
export default function CollectorReflectionStory({
  reflection: r,
  priority = false,
}: {
  reflection: CollectorReflection;
  /** Load the image(s) eagerly: set for the first story on the page. */
  priority?: boolean;
}) {
  const quoted = r.kind !== "artist-recollection";
  const twoUp = r.images.length > 1;

  return (
    <article
      id={r.id}
      aria-labelledby={`${r.id}-title`}
      className="scroll-mt-24 border-t border-sienna pt-16 md:pt-20"
    >
      <header className="max-w-2xl">
        <h2
          id={`${r.id}-title`}
          className="font-serif font-light text-3xl md:text-4xl leading-tight tracking-tight text-foreground"
        >
          {r.title}
        </h2>
        <p className="mt-3 font-sans font-light text-xs tracking-[0.15em] text-accent">
          {r.context}
          <span className="mx-2" aria-hidden>
            ·
          </span>
          {r.attribution}
        </p>
      </header>

      {/* Artwork at its full proportions; a pair sits side by side, stacked on phones */}
      <figure className="mt-10 md:mt-12">
        <div
          className={
            twoUp
              ? "grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 items-start max-w-4xl"
              : undefined
          }
        >
          {r.images.map((img) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading={priority ? "eager" : undefined}
              fetchPriority={priority ? "high" : undefined}
              sizes={
                twoUp
                  ? "(min-width: 1024px) 430px, (min-width: 640px) 50vw, 100vw"
                  : "(min-width: 1280px) 1150px, 100vw"
              }
              className="block w-full h-auto"
            />
          ))}
        </div>
        {r.artworkDetails && (
          <figcaption className="mt-3 font-sans font-light text-xs text-accent">
            <em className="font-serif text-sm text-foreground">{r.title}</em>
            <span className="mx-2" aria-hidden>
              ·
            </span>
            {r.artworkDetails}
          </figcaption>
        )}
      </figure>

      <figure className="mt-12 md:mt-16 max-w-3xl">
        {!quoted && <p className={`${eyebrowClass} mb-4`}>An artist&rsquo;s recollection</p>}
        <blockquote className="border-l border-sienna pl-6 md:pl-8">
          <p className="font-serif italic font-light text-2xl md:text-3xl leading-snug text-foreground">
            {quoted ? <>&ldquo;{r.pullQuote}&rdquo;</> : r.pullQuote}
          </p>
        </blockquote>
        <figcaption className="mt-4 pl-6 md:pl-8 font-sans font-light text-xs tracking-[0.2em] uppercase text-umber">
          {r.attribution}
        </figcaption>
      </figure>

      <details className="group mt-10 max-w-2xl">
        <summary className="w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden font-sans font-light text-xs tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors">
          <span className="group-open:hidden">Read the full reflection</span>
          <span className="hidden group-open:inline">Close the full reflection</span>
          <span
            className="inline-block ml-2 transition-transform duration-200 group-open:rotate-180"
            aria-hidden
          >
            ↓
          </span>
        </summary>
        <div className="mt-8 flex flex-col gap-5">
          {r.reflection.map((paragraph, i) => (
            <p key={i} className={bodyClass}>
              {paragraph}
            </p>
          ))}
          <p className="mt-2 font-sans font-light text-xs tracking-[0.2em] uppercase text-umber">
            {r.attribution}
          </p>
        </div>
      </details>
    </article>
  );
}
