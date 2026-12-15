import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import ArtworkCarousel from "@/components/ArtworkCarousel";
import FeaturedInterview from "@/components/FeaturedInterview";
import Footer from "@/components/Footer";
import { getHomeCarouselItems } from "@/lib/paintings";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />
        {/* Paintings and order: data/home-carousel.ts */}
        <ArtworkCarousel items={getHomeCarouselItems()} />
        <FeaturedInterview />
      </main>
      <Footer />
    </>
  );
}
