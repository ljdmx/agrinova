import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Architecture from "@/components/Architecture";
import SolutionsSection from "@/components/Solutions";
import GlobalImpact from "@/components/GlobalImpact";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Capabilities />
      <Architecture />
      <SolutionsSection />
      <GlobalImpact />
      <FinalCTA />
    </main>
  );
}
