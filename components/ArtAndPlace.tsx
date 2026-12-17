import Image from "next/image";
import Link from "next/link";

export default function ArtAndPlace() {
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
            In dialogue with the spaces we inhabit.
          </p>
        </div>
      </div>

      {/* One interior image, uncropped and centred: full width on phones, 90% from tablet up */}
      <div className="mt-14 md:mt-20 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Image
          src="/art-and-place/backstage-1-fireplace.webp"
          alt="Backstage 1, a ballet painting by Michelle R. Wilson, visualised above a stone fireplace in a sunlit living room with warm olive walls"
          width={1536}
          height={1024}
          quality={90}
          sizes="(min-width: 1280px) 1037px, (min-width: 768px) 90vw, 100vw"
          className="block w-full h-auto md:w-[90%] md:mx-auto"
        />
      </div>

      <div className="mt-16 md:mt-24 px-6 max-w-2xl mx-auto text-center">
        <p className="font-serif font-light text-2xl md:text-3xl leading-snug text-foreground text-balance">
          Welcoming commissions and creative collaborations within residential,
          commercial and public spaces.
        </p>
        <Link
          href="/inquiries"
          className="inline-block mt-10 px-8 py-3 bg-foreground text-background font-sans font-light text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-200"
        >
          Let&rsquo;s Create Together →
        </Link>
      </div>
    </section>
  );
}
