import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FaEnvelope, FaInstagram } from "react-icons/fa";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import InquiriesForm, { InquiriesFormFromUrl } from "@/components/InquiriesForm";

export const metadata: Metadata = {
  title: "Inquiries — Michelle R. Wilson",
  description:
    "Get in touch with Michelle R. Wilson about original paintings, commissions, creative collaborations, art rental and staging, or a studio visit.",
};

const INSTAGRAM_URL = "https://www.instagram.com/michelle.r.wilson";

// Overview, in order. Each of the first four has its own page.
const categories: { title: string; text: string; href?: string }[] = [
  {
    title: "Original Paintings",
    text: "For information about available works, pricing and purchasing, please get in touch.",
    href: "/inquiries/original-paintings",
  },
  {
    title: "Commissions",
    text: "A commission begins with a thoughtful conversation. It might be inspired by a meaningful place, a beloved landscape, a cherished memory or the feeling you would like to bring into a space.",
    href: "/inquiries/commissions",
  },
  {
    title: "Creative Collaborations",
    text: "I am particularly interested in creative collaborations with architects, interior designers, art advisors, galleries, curators, boutique hotels, retreats, wellness centres and other individuals and organizations whose work resonates with mine.",
    href: "/inquiries/collaborations",
  },
  {
    title: "Art Rental & Staging",
    text: "Please contact me to discuss the availability of artwork for rental, interior design or staging projects.",
    href: "/inquiries/art-rental",
  },
  {
    title: "Studio Visits",
    text: "Available by appointment in Vancouver, BC.",
  },
];

export default function InquiriesPage() {
  return (
    <>
      <NavBar />
      <main className="flex-1 pt-16">
        <section className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 py-16 md:py-24">
          <div className="flex flex-col gap-16">

            {/* ── Top: two columns ─────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

              {/* Left: intro + contact */}
              <div className="flex flex-col gap-8">
                <div>
                  <h1 className="font-serif font-light text-4xl sm:text-5xl leading-tight tracking-tight text-foreground">
                    Inquiries
                  </h1>
                  <div className="mt-5 flex flex-col gap-4">
                    <p className="font-serif font-light text-lg text-foreground leading-relaxed">
                      Thank you for your interest in my work.
                    </p>
                    <p className="font-serif font-light text-lg text-foreground leading-relaxed">
                      I welcome inquiries about original paintings, commissions,
                      studio visits and opportunities for collaboration.
                    </p>
                  </div>
                </div>

                <div className="w-10 h-px bg-muted" />

                <div className="flex flex-col gap-4">
                  <p className="font-serif font-light text-base text-foreground">
                    You can contact me directly at:
                  </p>
                  <a
                    href="mailto:studio@michellewilson.art"
                    className="flex items-center gap-3 group w-fit"
                  >
                    <FaEnvelope
                      size={15}
                      className="text-accent group-hover:text-foreground transition-colors shrink-0"
                    />
                    <span className="font-sans font-light text-sm text-accent group-hover:text-foreground transition-colors">
                      studio@michellewilson.art
                    </span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group w-fit"
                  >
                    <FaInstagram
                      size={15}
                      className="text-accent group-hover:text-foreground transition-colors shrink-0"
                    />
                    <span className="font-sans font-light text-sm text-accent group-hover:text-foreground transition-colors">
                      @michelle.r.wilson
                    </span>
                  </a>
                  <p className="font-serif font-light text-base text-foreground">
                    Or use the form below.
                  </p>
                </div>

                <div>
                  <p className="font-sans font-light text-xs tracking-[0.2em] uppercase text-accent">
                    Vancouver, BC — Canada
                  </p>
                  <p className="mt-1 font-sans font-light text-xs tracking-[0.2em] uppercase text-accent">
                    michellewilson.art
                  </p>
                </div>
              </div>

              {/* Right: overview of each kind of inquiry */}
              <div className="flex flex-col gap-7">
                {categories.map((c) => (
                  <div key={c.title}>
                    <h2 className="font-sans font-light text-[10px] tracking-[0.25em] uppercase text-accent mb-2">
                      {c.title}
                    </h2>
                    <p className="font-serif font-light text-sm leading-relaxed text-foreground">
                      {c.text}
                    </p>
                    {c.href && (
                      <Link
                        href={c.href}
                        className="inline-block mt-2 font-sans font-light text-xs tracking-wide text-accent hover:text-foreground transition-colors"
                      >
                        Learn more<span className="sr-only"> about {c.title}</span> →
                      </Link>
                    )}
                  </div>
                ))}

                <div className="pt-6 border-t border-muted">
                  <Link
                    href="/collector-reflections"
                    className="font-serif font-light text-base text-foreground hover:text-accent transition-colors"
                  >
                    Collector Reflections →
                  </Link>
                </div>
              </div>
            </div>

            {/* ── Bottom: one inquiry form, its type preselected from ?type= ── */}
            <Suspense fallback={<InquiriesForm />}>
              <InquiriesFormFromUrl />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
