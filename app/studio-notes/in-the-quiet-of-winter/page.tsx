import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import NoteDate from "@/components/NoteDate";
import { getStudioNote } from "@/data/studio-notes";

const note = getStudioNote("in-the-quiet-of-winter")!;

export const metadata: Metadata = {
  title: `${note.title} — Studio Notes — Michelle R. Wilson`,
  description: note.excerpt,
  openGraph: {
    title: note.title,
    description: note.excerpt,
    type: "article",
    publishedTime: note.published,
    authors: ["Michelle R. Wilson"],
    url: `https://michellewilson.art/studio-notes/${note.slug}`,
  },
};

const THOREAU_JOURNAL_URL =
  "https://www.walden.org/log-entry/23-august-1853-concord-mass/";
const NATURE_WALK_STUDY_URL = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4507237/";

const p = "font-serif font-light text-lg leading-relaxed text-foreground";
const inlineLink =
  "underline underline-offset-4 decoration-muted hover:decoration-foreground transition-colors";

export default function InTheQuietOfWinterPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1 pt-16">
        <article className="mx-auto max-w-2xl px-6 py-16 md:py-24">

          {/* Breadcrumb */}
          <p className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent mb-10">
            <Link href="/studio-notes" className="hover:text-foreground transition-colors">
              Studio Notes
            </Link>
          </p>

          <header className="mb-12">
            <h1 className="font-serif font-light text-4xl sm:text-5xl leading-tight tracking-tight text-foreground mb-4">
              In the Quiet of Winter
            </h1>
            <p className="font-serif font-light italic text-xl leading-snug text-accent mb-6">
              A reflection on time, nature and creativity
            </p>
            <NoteDate note={note} />
          </header>

          {/* The painting at its own proportions: no fixed frame, no cropping */}
          {note.image && (
            <figure className="mb-14">
              <Image
                src={note.image.src}
                alt={note.image.alt}
                width={1575}
                height={2000}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 768px) 100vw, 672px"
                className="block w-full h-auto bg-muted"
              />
              <figcaption className="mt-3 font-sans font-light text-xs text-accent">
                <em className="font-serif text-sm text-foreground">Threshold</em>
                <span className="mx-2" aria-hidden>·</span>
                Acrylic on Canvas · 16&Prime; × 20&Prime; · 2026
              </figcaption>
            </figure>
          )}

          {/* Epigraph */}
          <figure className="mb-14 border-l border-muted pl-6">
            <blockquote>
              <p className="font-serif font-light italic text-xl leading-relaxed text-foreground">
                &ldquo;Live in each season as it passes.&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-3 font-sans font-light text-xs tracking-wide text-accent">
              &mdash; Henry David Thoreau,{" "}
              <a
                href={THOREAU_JOURNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                Journal, August 23, 1853
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-6">
            <p className={p}>
              As the year draws to a close, I find myself reflecting on the ways
              we experience time. While we mark its passage through calendars
              and milestones, the natural world offers another way of
              understanding it, through the changing light, the turning of the
              seasons and the continual rhythms of life.
            </p>
            <p className={p}>
              There is something deeply comforting about the quiet of winter.
              The bare branches reveal the shapes of trees so often hidden
              beneath their leaves. Beneath the surface, life continues in ways
              we cannot always see.
            </p>
            <p className={p}>
              I am fascinated by how our relationship with nature can influence
              our inner world. A{" "}
              <a
                href={NATURE_WALK_STUDY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLink}
              >
                neuroscience study
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              found that walking in nature reduced repetitive negative thinking
              and activity in a region of the brain associated with it. I find
              it beautiful that the simple act of spending time among trees can
              help quiet the mind.
            </p>
            <p className={p}>
              I have been thinking about how these rhythms are reflected in
              creativity. There are seasons of inspiration and expression, and
              seasons of listening, resting and gathering. Each has its place.
              Sometimes the most meaningful part of the creative process happens
              in the spaces between making, when we allow ourselves to simply
              notice and be curious.
            </p>
            <p className={p}>
              Lately, I find myself drawn to circles and spirals: forms that
              echo throughout nature and speak to me of connection, continuity
              and renewal. I wonder how these might find their way into my
              paintings in the coming year.
            </p>
            <p className={p}>
              As we move through this threshold between years, perhaps there is
              an invitation to pause. To spend a little more time in the company
              of nature, to notice beauty in the ordinary, and to make space for
              whatever is quietly emerging within us.
            </p>
            <p className={p}>
              May we find moments of peace and stillness in this season, and
              trust in the natural rhythms of our own becoming.
            </p>
          </div>

          <div className="mt-16 pt-10 border-t border-muted flex flex-col gap-6">
            <Link
              href="/work/returning"
              className="w-fit font-serif font-light text-lg text-foreground hover:text-accent transition-colors"
            >
              View <em>Threshold</em> in the <em>Returning</em> Series →
            </Link>
            <Link
              href="/studio-notes"
              className="w-fit font-sans font-light text-xs tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors"
            >
              ← Back to Studio Notes
            </Link>
          </div>

        </article>
      </main>
      <Footer />
    </>
  );
}
