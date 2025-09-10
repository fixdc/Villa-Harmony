import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { VillaShowcase } from "@/components/sections/villa-showcase";
import { AIRecommender } from "@/components/sections/ai-recommender";
import { Testimonials } from "@/components/sections/testimonials";
import { MapAndAbout } from "@/components/sections/map-and-about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <VillaShowcase />
        <AIRecommender />
        <Testimonials />
        <MapAndAbout />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
