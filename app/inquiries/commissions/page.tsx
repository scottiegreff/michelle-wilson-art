import type { Metadata } from "next";
import Link from "next/link";
import InquiryPage from "@/components/InquiryPage";
import ReflectionExcerpt from "@/components/ReflectionExcerpt";
import { reflectionsFor } from "@/data/collector-reflections";
import { inquiryFormHref } from "@/lib/inquiries";
import { bodyClass, buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Commissions — Michelle R. Wilson",
  description:
    "Commissioned paintings inspired by meaningful places, landscapes, architecture and memories, and site-responsive commissions for residential, commercial, hospitality, wellness and public spaces.",
};

const kinds = [
  {
    title: "Private and residential commissions",
    text: "Meaningful landscapes, architecture, homes, places and cherished memories.",
  },
  {
    title: "Interior design and architectural commissions",
    text: "Artwork in dialogue with the character, light, materials, scale and intention of a space.",
  },
  {
    title: "Commercial and hospitality commissions",
    text: "Original art for thoughtfully considered environments, including boutique hotels, retreats and wellness spaces.",
  },
];

export default function CommissionsPage() {
  // Ray & Connie's Florence commission leads (data/collector-reflections.ts)
  const featured = reflectionsFor("commissions");

  return (
    <InquiryPage
      title="Commissions"
      intro={
        <>
          <p className={bodyClass}>
            A commission begins with a thoughtful conversation. It might be
            inspired by a meaningful place, a beloved landscape, a cherished
            memory or the feeling you would like to bring into a space.
            Together, we explore images, ideas, scale and atmosphere to create
            a painting with personal meaning.
          </p>
          <p className={bodyClass}>
            I welcome inquiries about commissions inspired by landscapes,
            architecture, meaningful homes and memories, as well as
            site-responsive commissions for residential, commercial,
            hospitality, wellness and public spaces.
          </p>
        </>
      }
    >
      {featured.map((reflection) => (
        <section
          key={reflection.id}
          aria-label={`${reflection.title}, a commission`}
          className="mt-20 md:mt-28 mx-auto max-w-5xl"
        >
          <ReflectionExcerpt
            reflection={reflection}
            sizes="(min-width: 1280px) 1024px, 100vw"
            linkLabel="Read the Full Reflection →"
          />
        </section>
      ))}

      <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-muted grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {kinds.map((k) => (
          <div key={k.title}>
            <h2 className="font-serif font-light text-xl md:text-2xl leading-snug text-foreground text-balance">
              {k.title}
            </h2>
            <p className="mt-3 font-serif font-light text-base leading-relaxed text-foreground">
              {k.text}
            </p>
          </div>
        ))}
      </div>

      <section aria-labelledby="how-we-begin" className="mt-20 md:mt-24 max-w-2xl">
        <h2
          id="how-we-begin"
          className="font-serif font-light text-2xl md:text-3xl leading-tight tracking-tight text-foreground"
        >
          How we begin
        </h2>
        <p className={`mt-5 ${bodyClass}`}>
          Each project begins with a conversation about the inspiration,
          intended space and possibilities. Size, medium, timeline and
          investment can be discussed individually before any commitment.
        </p>
      </section>

      <div className="mt-16 md:mt-20 pt-10 border-t border-muted">
        <Link href={inquiryFormHref("commission")} className={buttonClass}>
          Discuss a Commission →
        </Link>
      </div>
    </InquiryPage>
  );
}
