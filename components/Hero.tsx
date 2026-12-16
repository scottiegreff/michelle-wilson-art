import Image from "next/image";
import Link from "next/link";
import { ctaLinkClass, eyebrowClass } from "@/lib/styles";

const introClass =
  "font-serif font-light text-lg md:text-xl leading-relaxed text-foreground text-balance";

export default function Hero() {
  return (
    <section>
      <h1 className="sr-only">Michelle R. Wilson — Visual Artist</h1>

      {/* Opening artwork — full width, full screen height minus navbar */}
      <div className="relative w-full mt-16" style={{ height: "calc(100svh - 64px)" }}>
        <Image
          src="/hero.png"
          alt="Held, from the Returning series, a painting by Michelle R. Wilson"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Featured work */}
      <div className="px-6 pt-16 md:pt-24 text-center max-w-xl mx-auto">
        <p className={`${eyebrowClass} mb-5`}>Featured Work</p>
        <h2 className="font-serif font-light text-3xl md:text-4xl leading-tight tracking-tight text-foreground">
          <em>Held</em>
        </h2>
        <p className="mt-3 font-sans font-light text-xs tracking-[0.15em] text-accent">
          Acrylic on canvas, 48 × 48 in.
        </p>
        <p className="mt-8 font-serif font-light text-lg md:text-xl text-foreground">
          From the ongoing series <em>Returning</em>
        </p>
        <p className="mt-1 font-serif italic font-light text-lg md:text-xl text-accent">
          An exploration of place and presence.
        </p>
        <Link href="/work" className={`inline-block mt-8 ${ctaLinkClass}`}>
          Explore the Work →
        </Link>
      </div>

      <div className="mt-16 md:mt-24 mx-auto w-10 h-px bg-muted" />

      {/* Introduction */}
      <div className="px-6 pt-16 md:pt-24 max-w-xl mx-auto text-center">
        <p className="font-serif font-light text-2xl md:text-3xl leading-snug text-foreground">
          I&rsquo;m Michelle R. Wilson
        </p>
        <p className="mt-1 font-serif font-light text-lg md:text-xl leading-relaxed text-accent">
          A visual artist based in Vancouver, Canada.
        </p>
        <div className="mt-8 flex flex-col gap-5">
          <p className={introClass}>
            My creative practice is shaped by a deepening relationship with the
            natural world and a curiosity about what it means to be human, in
            relationship with the mystery and interconnectedness of life.
          </p>
          <p className={introClass}>
            Through painting, I&rsquo;m drawn to the quiet beauty of everyday
            moments, the experience of place, and the sense of wonder and
            connection they can evoke.
          </p>
        </div>
      </div>
    </section>
  );
}
