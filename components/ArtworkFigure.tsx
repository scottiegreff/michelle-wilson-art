import Image from "next/image";
import Link from "next/link";

/** An artwork (or a labelled visualization) at its full proportions, with a caption. */
export default function ArtworkFigure({
  src,
  alt,
  width,
  height,
  sizes,
  title,
  details,
  href,
  className,
}: {
  src: string;
  alt: string;
  /** Pixel size of the image file. */
  width: number;
  height: number;
  sizes: string;
  /** Artwork title, italicized in the caption. */
  title: string;
  /** e.g. "Acrylic on Canvas · 40″ × 30″ · 2011" or "Interior visualization" */
  details?: string;
  /** Where the image links, e.g. the painting on its series page. */
  href?: string;
  className?: string;
}) {
  const image = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className="block w-full h-auto"
    />
  );

  return (
    <figure className={className}>
      {href ? (
        <Link href={href} className="block hover:opacity-90 transition-opacity">
          {image}
        </Link>
      ) : (
        image
      )}
      <figcaption className="mt-3 font-sans font-light text-xs text-accent">
        <em className="font-serif text-sm text-foreground">{title}</em>
        {details && (
          <>
            <span className="mx-2" aria-hidden>
              ·
            </span>
            {details}
          </>
        )}
      </figcaption>
    </figure>
  );
}
