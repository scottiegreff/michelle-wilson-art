import Link from "next/link";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import ArtworkCarousel from "@/components/ArtworkCarousel";
import FeaturedInterview from "@/components/FeaturedInterview";
import ArtAndPlace from "@/components/ArtAndPlace";
import Footer from "@/components/Footer";
import { getHomeCarouselItems } from "@/lib/paintings";
import { ctaLinkClass } from "@/lib/styles";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />
        {/* Paintings and order: data/home-carousel.ts */}
        <ArtworkCarousel items={getHomeCarouselItems()} />
        <div className="px-6 pb-20 md:pb-28 text-center">
          <Link href="/inquiries" className={ctaLinkClass}>
            Inquire About a Painting →
          </Link>
        </div>
        <FeaturedInterview />
        <ArtAndPlace />
      </main>
      <Footer />
    </>
  );
}
