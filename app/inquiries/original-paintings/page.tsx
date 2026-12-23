import type { Metadata } from "next";
import Link from "next/link";
import ArtworkFigure from "@/components/ArtworkFigure";
import InquiryPage from "@/components/InquiryPage";
import ReflectionExcerpt from "@/components/ReflectionExcerpt";
import { reflectionsFor } from "@/data/collector-reflections";
import { inquiryFormHref } from "@/lib/inquiries";
import { findPainting, paintingDetails, paintingHref } from "@/lib/paintings";
import { paintingAlt } from "@/lib/painting-utils";
import { bodyClass, buttonClass, ctaLinkClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Original Paintings — Michelle R. Wilson",
  description:
    "Original paintings by Michelle R. Wilson. Get in touch about availability, dimensions, pricing, purchasing and private studio viewings in Vancouver.",
};

// A small selection, each linking to its collection page. Titles must match
// data/paintings/*.json; width and height are the image file's pixel size.
// Portrait-format works first, then landscape-format, so each row lines up.
const selection = [
  { title: "Threshold", width: 1575, height: 2000 },
  { title: "Quiet Hour", width: 1487, height: 2000 },
  { title: "Pacific Shore", width: 2000, height: 1670 },
  { title: "Palm Springs 2", width: 2000, height: 1614 },
];

export default function OriginalPaintingsPage() {
  // Purchase stories only, as they arrive (data/collector-reflections.ts)
  const reflections = reflectionsFor("original-paintings");

  return (
    <InquiryPage
      title="Original Paintings"
      intro={
        <>
          <p className={bodyClass}>
            I invite you to explore my original paintings, each shaped by my
            relationship with the living world and the experiences, places and
            moments that have captured my attention. If a particular piece
            resonates with you, I would love to hear from you.
          </p>
          <p className={bodyClass}>
            Please get in touch for information about availability, dimensions,
            pricing, purchasing and private studio viewings in Vancouver.
          </p>
        </>
      }
    >
      <div className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-2 gap-x-10 md:gap-x-16 gap-y-14 md:gap-y-20 items-start max-w-5xl">
        {selection.map(({ title, width, height }) => {
          const found = findPainting(title, "app/inquiries/original-paintings/page.tsx");
          return (
            <ArtworkFigure
              key={found.painting.src}
              src={found.painting.src}
              alt={paintingAlt(found.painting)}
              width={width}
              height={height}
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
              title={found.painting.title}
              details={paintingDetails(found.painting)}
              href={paintingHref(found)}
            />
          );
        })}
      </div>

      {reflections.map((reflection) => (
        <section
          key={reflection.id}
          aria-label={`${reflection.title}, a collector's reflection`}
          className="mt-20 md:mt-28 mx-auto max-w-5xl"
        >
          <ReflectionExcerpt
            reflection={reflection}
            sizes="(min-width: 1280px) 1024px, 100vw"
            linkLabel="Read the Full Reflection →"
          />
        </section>
      ))}

      <div className="mt-20 md:mt-24 pt-10 border-t border-muted flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-12">
        <Link href={inquiryFormHref("original-artwork")} className={`w-fit ${buttonClass}`}>
          Inquire About a Painting →
        </Link>
        <Link href="/work" className={`w-fit ${ctaLinkClass}`}>
          Explore the Work →
        </Link>
      </div>
    </InquiryPage>
  );
}
