import Image from "next/image";
import Link from "next/link";
import ReflectionExcerpt from "@/components/ReflectionExcerpt";
import { reflectionsFor } from "@/data/collector-reflections";
import { buttonClass } from "@/lib/styles";

export default function ArtAndPlace() {
  // Ray & Connie's Florence commission (data/collector-reflections.ts)
  const [reflection] = reflectionsFor("home");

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
            Original art for spaces that invite presence.
          </p>
        </div>
      </div>

      {/* One interior image, uncropped and centred: full width on phones, 90% from tablet up */}
      <figure className="mt-14 md:mt-20 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Image
          src="/art-and-place/backstage-1-fireplace.webp"
          alt="Backstage 1, a ballet painting by Michelle R. Wilson, visualised above a stone fireplace in a sunlit living room with warm olive walls"
          width={1536}
          height={1024}
          quality={90}
          sizes="(min-width: 1280px) 1037px, (min-width: 768px) 90vw, 100vw"
          className="block w-full h-auto md:w-[90%] md:mx-auto"
        />
        <figcaption className="mt-3 text-center font-sans font-light text-xs tracking-wide text-accent">
          <em className="font-serif text-sm">Backstage 1</em>
          <span className="mx-2" aria-hidden>
            ·
          </span>
          Interior visualization
        </figcaption>
      </figure>

      <div className="mt-16 md:mt-24 px-6 max-w-2xl mx-auto text-center">
        <p className="font-serif font-light text-xl md:text-2xl leading-snug text-foreground text-balance">
          Welcoming commissions and creative collaborations with collectors,
          architects, interior designers and those creating thoughtfully
          considered residential, commercial, hospitality, wellness and public
          spaces.
        </p>
      </div>

      {reflection && (
        <div className="mt-16 md:mt-24 mx-auto max-w-5xl px-6 md:px-10">
          <ReflectionExcerpt
            reflection={reflection}
            sizes="(min-width: 1024px) 944px, 100vw"
          />
        </div>
      )}

      <div className="mt-16 md:mt-20 px-6 text-center">
        <Link href="/inquiries" className={buttonClass}>
          Let&rsquo;s Create Together →
        </Link>
      </div>
    </section>
  );
}
