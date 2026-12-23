import Image from "next/image";
import Link from "next/link";
import type { CollectorReflection } from "@/data/collector-reflections";
import { ctaLinkClass, eyebrowClass } from "@/lib/styles";

type Props = {
  reflection: CollectorReflection;
  /** `sizes` for the artwork image(s), matching the column they sit in. */
  sizes: string;
  linkLabel?: string;
};

/** The artwork, its short quote and a link to the full story on Collector Reflections. */
export default function ReflectionExcerpt({
  reflection: r,
  sizes,
  linkLabel = "Read Collector Reflections →",
}: Props) {
  const quoted = r.kind !== "artist-recollection";

  return (
    <div className="text-center">
      {/* Each artwork at its full proportions, uncropped */}
      <div
        className={
          r.images.length > 1
            ? "grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 items-start"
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
            sizes={sizes}
            className="block w-full h-auto"
          />
        ))}
      </div>

      <p className="mt-8 font-serif font-light text-2xl md:text-3xl leading-tight tracking-tight text-foreground">
        <em>{r.title}</em>
      </p>
      <p className="mt-2 font-serif italic font-light text-lg text-accent text-balance">
        {r.context}
      </p>
      {r.artworkDetails && (
        <p className="mt-2 font-sans font-light text-xs tracking-[0.15em] text-accent">
          {r.artworkDetails}
        </p>
      )}

      <figure className="mt-12 md:mt-14 max-w-2xl mx-auto">
        {!quoted && <p className={`${eyebrowClass} mb-4`}>An artist&rsquo;s recollection</p>}
        <blockquote>
          <p className="font-serif italic font-light text-2xl md:text-3xl leading-snug text-foreground text-balance">
            {quoted ? <>&ldquo;{r.pullQuote}&rdquo;</> : r.pullQuote}
          </p>
        </blockquote>
        <figcaption className="mt-5 font-sans font-light text-xs tracking-[0.2em] uppercase text-accent">
          {r.attribution}
        </figcaption>
      </figure>

      <Link href={`/collector-reflections#${r.id}`} className={`inline-block mt-8 ${ctaLinkClass}`}>
        {linkLabel}
      </Link>
    </div>
  );
}
