import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { eyebrowClass } from "@/lib/styles";

/** Shared frame for the pages beneath Inquiries: breadcrumb, title, introduction, back link. */
export default function InquiryPage({
  title,
  intro,
  children,
}: {
  title: string;
  /** Introductory paragraphs, shown beneath the title. */
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <NavBar />
      <main className="flex-1 pt-16">
        <article className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 py-16 md:py-24">
          <p className={`${eyebrowClass} mb-10`}>
            <Link href="/inquiries" className="hover:text-foreground transition-colors">
              Inquiries
            </Link>
            <span className="mx-2" aria-hidden>
              →
            </span>
            {title}
          </p>

          <header className="max-w-2xl">
            <h1 className="font-serif font-light text-5xl md:text-6xl leading-tight tracking-tight text-foreground mb-8">
              {title}
            </h1>
            <div className="w-10 h-px bg-muted mb-8" />
            <div className="flex flex-col gap-6">{intro}</div>
          </header>

          {children}

          <Link
            href="/inquiries"
            className="inline-block mt-16 font-sans font-light text-xs tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors"
          >
            ← Back to Inquiries
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
