// Opens Lysa Flower's post scrolled to Michelle's interview section.
const INTERVIEW_URL =
  "https://lysaflower.substack.com/p/having-a-kylo-ren-day-find-your-zen#%C2%A7a-quickie-interview-with";

const linkClass =
  "font-sans font-light text-xs tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors";

export default function FeaturedInterview() {
  return (
    <section
      aria-labelledby="featured-interview-heading"
      className="px-6 pb-20 md:pb-28 max-w-xl mx-auto"
    >
      <div className="border-t border-muted pt-14 md:pt-20 text-center">
        <p className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent mb-4">
          Featured Interview
        </p>
        <h2
          id="featured-interview-heading"
          className="font-serif font-light text-3xl md:text-4xl leading-tight tracking-tight text-balance text-foreground"
        >
          In Conversation with Lysa Flower
        </h2>
        <p className="mt-2 font-sans font-light text-xs tracking-[0.15em] text-accent">
          Don&rsquo;t Murder the Fun-ness &middot; Substack
        </p>
        <p className="mt-6 font-serif font-light text-lg leading-relaxed text-foreground">
          A conversation exploring creativity, artistic practice and the
          experiences that shape how I create.
        </p>
        <a
          href={INTERVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block mt-8 ${linkClass}`}
        >
          Read the Interview →<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
