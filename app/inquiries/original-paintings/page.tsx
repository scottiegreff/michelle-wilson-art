import type { Metadata } from "next";
import Link from "next/link";
import InquiryPage from "@/components/InquiryPage";
import ReflectionExcerpt from "@/components/ReflectionExcerpt";
import { reflectionsFor } from "@/data/collector-reflections";
import { inquiryFormHref } from "@/lib/inquiries";
import { bodyClass, buttonClass, ctaLinkClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Original Paintings — Michelle R. Wilson",
  description:
    "Original paintings by Michelle R. Wilson. Get in touch about availability, dimensions, pricing, purchasing and private studio viewings in Vancouver.",
};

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

      <div className="mt-16 md:mt-20 pt-10 border-t border-muted flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-12">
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
