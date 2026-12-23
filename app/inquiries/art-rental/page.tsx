import type { Metadata } from "next";
import Link from "next/link";
import ArtworkFigure from "@/components/ArtworkFigure";
import InquiryPage from "@/components/InquiryPage";
import { inquiryFormHref } from "@/lib/inquiries";
import { findPainting, paintingDetails, paintingHref } from "@/lib/paintings";
import { paintingAlt } from "@/lib/painting-utils";
import { bodyClass, ctaLinkClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Art Rental & Staging — Michelle R. Wilson",
  description:
    "Selected conversations about the rental and placement of original artwork by Michelle R. Wilson in thoughtfully considered environments.",
};

// Kept brief and secondary to Creative Collaborations. Publish no rental
// prices, terms or availability here unless Michelle has confirmed them.
export default function ArtRentalPage() {
  const found = findPainting("Canola Field", "app/inquiries/art-rental/page.tsx");

  return (
    <InquiryPage
      title="Art Rental & Staging"
      intro={
        <>
          <p className={bodyClass}>
            Original artwork can bring warmth, character and a sense of
            presence to the spaces we inhabit. I am open to selected
            conversations about artwork rental and placement in thoughtfully
            considered environments.
          </p>
          <p className={bodyClass}>
            Availability, duration, installation and rental arrangements can be
            discussed individually.
          </p>
        </>
      }
    >
      <ArtworkFigure
        src={found.painting.src}
        alt={paintingAlt(found.painting)}
        width={1952}
        height={1611}
        sizes="(min-width: 768px) 576px, 100vw"
        title={found.painting.title}
        details={paintingDetails(found.painting)}
        href={paintingHref(found)}
        className="mt-16 md:mt-20 max-w-xl"
      />

      <div className="mt-16 pt-10 border-t border-muted">
        <Link href={inquiryFormHref("art-rental-staging")} className={ctaLinkClass}>
          Inquire About Art Rental &amp; Staging →
        </Link>
      </div>
    </InquiryPage>
  );
}
