import type { Metadata } from "next";
import Link from "next/link";
import InquiryPage from "@/components/InquiryPage";
import { inquiryFormHref } from "@/lib/inquiries";
import { bodyClass, ctaLinkClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Art Rental & Staging — Michelle R. Wilson",
  description:
    "Selected conversations about the rental and placement of original artwork by Michelle R. Wilson in thoughtfully considered environments.",
};

// Kept brief and secondary to Creative Collaborations. Publish no rental
// prices, terms or availability here unless Michelle has confirmed them.
export default function ArtRentalPage() {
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
      <div className="mt-16 pt-10 border-t border-muted">
        <Link href={inquiryFormHref("art-rental-staging")} className={ctaLinkClass}>
          Inquire About Art Rental &amp; Staging →
        </Link>
      </div>
    </InquiryPage>
  );
}
