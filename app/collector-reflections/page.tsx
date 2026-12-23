import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import CollectorReflectionStory from "@/components/CollectorReflectionStory";
import { publishedReflections } from "@/data/collector-reflections";
import { bodyClass, buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Collector Reflections — Michelle R. Wilson",
  description:
    "Stories of art, memory, place and connection: collectors reflect on how a painting by Michelle R. Wilson became part of their lives.",
};

export default function CollectorReflectionsPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1 pt-16">
        <section className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 py-16 md:py-24">

          <header className="max-w-2xl">
            <h1 className="font-serif font-light text-5xl md:text-6xl leading-tight tracking-tight text-foreground">
              Collector Reflections
            </h1>
            <p className="mt-4 font-serif italic font-light text-xl md:text-2xl text-accent">
              Stories of art, memory, place and connection.
            </p>
            <div className="mt-8 w-10 h-px bg-muted" />
            <p className={`mt-8 ${bodyClass}`}>
              One of the most meaningful aspects of my practice is learning how
              a painting becomes part of someone else&rsquo;s life. These
              reflections offer a glimpse into the connections people have
              formed with my artwork and the ways it continues to bring beauty,
              meaning and presence to the spaces they inhabit.
            </p>
          </header>

          {/* Stories: data/collector-reflections.ts */}
          <div className="mt-20 md:mt-28 flex flex-col gap-24 md:gap-32">
            {publishedReflections.map((reflection, i) => (
              <CollectorReflectionStory
                key={reflection.id}
                reflection={reflection}
                priority={i === 0}
              />
            ))}
          </div>

          {/* Closing invitation */}
          <div className="mt-24 md:mt-32 pt-16 md:pt-20 border-t border-muted text-center">
            <p className="mx-auto max-w-2xl font-serif font-light text-2xl md:text-3xl leading-snug text-foreground text-balance">
              Do you have a place, memory or meaningful space you would love to
              bring to life through art?
            </p>
            <Link href="/inquiries" className={`mt-10 ${buttonClass}`}>
              Let&rsquo;s Create Together →
            </Link>
          </div>

        </section>
      </main>
      <Footer />
    </>
  );
}
