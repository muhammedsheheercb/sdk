import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "./(section)/Hero";
import Follow from "./(section)/Follow";
import Unique from "./(section)/Unique";
import Reserve from "./(section)/Reserve";
import Gallery from "./(section)/Gallery";
import EventsSection from "./(section)/Events";
import FoodShowcaseSection from "./(section)/FoodShowcaseSection";
import Reviews from "./(section)/review/Review";

export default function HomePage() {
  return (
    <main className="relative flex h-full w-full overflow-hidden">
      <div className="flex h-full w-full flex-col items-center justify-center">
        <Navbar />
        <Hero />
        {/* <Highlights /> */}
        <Unique />
        <FoodShowcaseSection />
        {/* <Menu /> */}

        {/* <Story /> */}
        {/* <Reviews /> */}
        <EventsSection />
        <Reserve />
        <Gallery />
        <Follow />

        {/* <Map /> */}
        <Footer />
      </div>
    </main>
  );
}
