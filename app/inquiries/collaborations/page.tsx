import type { Metadata } from "next";
import Link from "next/link";
import ArtworkFigure from "@/components/ArtworkFigure";
import InquiryPage from "@/components/InquiryPage";
import { inquiryFormHref } from "@/lib/inquiries";
import { bodyClass, buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Creative Collaborations — Michelle R. Wilson",
  description:
    "Creative collaborations with architects, interior designers, art advisors, galleries, curators, boutique hotels, retreats and wellness centres: original artwork and site-responsive commissions in harmony with a place.",
};

export default function CollaborationsPage() {
  return (
    <InquiryPage
      title="Creative Collaborations"
      intro={
        <>
          <p className={bodyClass}>
            I welcome opportunities to connect with people who share an
            appreciation for art, nature, architecture and the ways our
            surroundings shape our experience of the world.
          </p>
          <p className={bodyClass}>
            I am particularly interested in creative collaborations with
            architects, interior designers, art advisors, galleries, curators,
            boutique hotels, retreats, wellness centres and other individuals
            and organizations whose work resonates with mine.
          </p>
          <p className={bodyClass}>
            Together, we can explore original artwork, site-responsive
            commissions and creative projects that feel in harmony with the
            character and intention of a place, and invite a sense of presence,
            connection and well-being.
          </p>
        </>
      }
    >
      {/* Art in a space. This room is a digital visualization, labelled as such. */}
      <ArtworkFigure
        src="/art-and-place/backstage-1-fireplace.webp"
        alt="Backstage 1, a ballet painting by Michelle R. Wilson, visualised above a stone fireplace in a sunlit living room with warm olive walls"
        width={1536}
        height={1024}
        sizes="(min-width: 1280px) 1152px, 100vw"
        title="Backstage 1"
        details="Interior visualization"
        className="mt-20 md:mt-28"
      />

      <div className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-muted text-center">
        <Link href={inquiryFormHref("collaboration")} className={buttonClass}>
          Let&rsquo;s Create Together →
        </Link>
      </div>
    </InquiryPage>
  );
}
