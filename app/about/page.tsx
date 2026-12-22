import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Michelle R. Wilson",
  description:
    "Michelle R. Wilson is a visual artist based in Vancouver, BC, working in acrylic on canvas. Her paintings explore landscape, memory, and the places that hold us.",
};

const p = "font-serif font-light text-lg leading-relaxed text-foreground";
const h2 = "font-serif font-light text-2xl md:text-3xl leading-tight tracking-tight text-foreground";
const caption = "mt-3 font-sans font-light text-xs tracking-wide text-accent";

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1 pt-16">
        <section className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 py-16 md:py-24">

          <h1 className="font-serif font-light text-4xl sm:text-5xl leading-tight tracking-tight text-foreground">
            About
          </h1>
          <div className="mt-8 w-10 h-px bg-muted" />

          {/* ── Introduction, beside the Musée Matisse photograph ── */}
          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <figure>
              <Image
                src="/about/musee-matisse-nice.webp"
                alt="Michelle R. Wilson standing before a wall-sized Matisse cut-out of brightly coloured flowers at the Musée Matisse in Nice, France"
                width={1024}
                height={768}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, 100vw"
                className="block w-full h-auto"
              />
              <figcaption className={caption}>
                At the Musée Matisse, Nice, France.
              </figcaption>
            </figure>
            <div className="flex flex-col gap-6 max-w-xl">
              <p className={p}>
                I&rsquo;m Michelle, a visual artist living and working in
                Vancouver, British Columbia.
              </p>
              <p className={p}>
                My paintings are shaped by the places I encounter, the
                experiences that move me and an unending appreciation for the
                beauty and complexity of the natural world.
              </p>
              <p className={p}>
                I&rsquo;m fascinated by how certain places can evoke something
                in us that&rsquo;s difficult to put into words. I find myself
                drawn to experiences that awaken a sense of wonder and invite me
                to see the world a little differently.
              </p>
            </div>
          </div>

          {/* ── Creative Beginnings ─────────────────────── */}
          <h2 className={`${h2} mt-24 md:mt-32`}>Creative Beginnings</h2>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            {/* Portrait sits right on desktop, above its passage on mobile */}
            <figure className="lg:order-last">
              <Image
                src="/work/portraits/grandpa.webp"
                alt="Grandpa, an oil portrait by Michelle R. Wilson of her grandfather smiling in glasses and a ball cap against a green, softly tiled background"
                width={2000}
                height={1394}
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, 100vw"
                className="block w-full h-auto"
              />
              <figcaption className={caption}>
                <em>Grandpa</em>, oil on panel, 45 × 29 in.
              </figcaption>
            </figure>
            <div className="flex flex-col gap-6 max-w-xl">
              <p className={p}>
                My relationship with painting began in childhood in
                Saskatchewan. During years when illness often kept me on the
                edges of the activities I longed to join, my grandmother
                encouraged me to paint. Through painting, I discovered a world
                that was always open to me.
              </p>
              <p className={p}>
                My grandfather was also an artist, and these early creative
                influences have stayed with me throughout my life. Perhaps it is
                partly because of those formative years that I now feel such a
                deep curiosity about the world, a love of adventure and a desire
                to experience life as fully as I can.
              </p>
            </div>
          </div>

          <div className="mt-12 md:mt-16 flex flex-col gap-6 max-w-2xl">
            <p className={p}>
              I later studied art at Capilano University and have continued
              developing my painting practice over more than three decades.
            </p>
            <p className={p}>
              Nature has become an increasingly important part of my life and
              creative practice. Living in the city, I find myself seeking out
              forests, gardens and the water&rsquo;s edge, drawn to the beauty,
              complexity and rhythms of the living world.
            </p>
            <p className={p}>
              Travel, photography and writing are also meaningful parts of my
              creative life. I love exploring unfamiliar places, noticing what
              captures my attention and allowing these experiences to find their
              way into my work.
            </p>
            <p className={p}>
              Alongside my artistic life, I&rsquo;ve spent many years working in
              service to others through behavioural medicine, education and
              community services. My ongoing study and practice of mindfulness,
              embodiment and well-being have deepened my understanding of our
              inner lives, our relationships and the ways we experience the
              world.
            </p>
            <p className={p}>
              I&rsquo;m drawn to learning from different wisdom traditions and
              the experiences of those who came before us. At the heart of this
              ongoing exploration is an intention to live with greater
              awareness, humility, compassion and care.
            </p>
            <p className={p}>
              My practice is guided by observation, intuition and curiosity.
            </p>
          </div>

          {/* ── Art Within Spaces ───────────────────────── */}
          <div className="mt-20 md:mt-28 flex flex-col gap-6 max-w-2xl">
            <h2 className={`${h2} mb-2`}>Art Within Spaces</h2>
            <p className={p}>
              I have a deep appreciation for architecture, interiors and the
              relationship between art and the spaces we inhabit. I&rsquo;m
              fascinated by how a painting can shift the feeling of a room,
              create a sense of warmth or invite a moment of presence. I love
              imagining how art becomes part of the fabric of everyday life,
              bringing beauty and meaning to the places we call home.
            </p>
            <p className={p}>
              My work is held in private collections across Canada and the
              United States. I welcome commissions, studio visits and
              opportunities for collaboration with collectors, interior
              designers, architects and fellow creatives.
            </p>
          </div>

          {/* ── Links ───────────────────────────────────── */}
          <div className="mt-20 md:mt-24 pt-12 border-t border-muted max-w-2xl flex flex-col gap-6">
            <Link
              href="/artist-statement"
              className="w-fit font-serif font-light text-lg text-foreground hover:text-accent transition-colors"
            >
              Read My Artist Statement →
            </Link>
            <Link
              href="/work"
              className="w-fit font-serif font-light text-lg text-foreground hover:text-accent transition-colors"
            >
              Explore the Work →
            </Link>
            <Link
              href="/inquiries"
              className="w-fit inline-block mt-2 px-8 py-3 bg-foreground text-background font-sans font-light text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-200"
            >
              Get in Touch
            </Link>
          </div>

        </section>
      </main>
      <Footer />
    </>
  );
}
