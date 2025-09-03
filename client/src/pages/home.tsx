import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { GameOverview } from "@/components/game-overview";
import { FeaturesSection } from "@/components/features-section";
import { GallerySection } from "@/components/gallery-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <GameOverview />
      <FeaturesSection />
      <GallerySection />
      <CTASection />
      <Footer />
    </div>
  );
}
