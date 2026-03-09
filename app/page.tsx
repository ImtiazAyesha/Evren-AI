import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TrustBarSection from "@/components/sections/TrustBarSection";
import ChaosToClaritySection from "@/components/sections/ChaosToClaritySection";
import ServiceBentoSection from "@/components/sections/ServiceBentoSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import AuthorityMockupSection from "@/components/sections/AuthorityMockupSection";
import PeerReviewSection from "@/components/sections/PeerReviewSection";
import ImplementationSpecsSection from "@/components/sections/ImplementationSpecsSection";
import ConversionSection from "@/components/sections/ConversionSection";

export default function HomePage() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <HeroSection />
        <TrustBarSection />
        <ChaosToClaritySection />
        <ServiceBentoSection />
        <RoadmapSection />
        <AuthorityMockupSection />
        <PeerReviewSection />
        <ImplementationSpecsSection />
        <ConversionSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
