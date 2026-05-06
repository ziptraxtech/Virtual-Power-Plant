import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import WhyBessSection from "@/components/WhyBessSection";
import ServicesSection from "@/components/ServicesSection";
import DemandResponseSection from "@/components/DemandResponseSection";
import B2BFlowsSection from "@/components/B2BFlowsSection";
import ContractSection from "@/components/ContractSection";
import TradingSection from "@/components/TradingSection";
import LoginSection from "@/components/LoginSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsBar />
        <ServicesSection />
        <WhyBessSection />
        <DemandResponseSection />
        <B2BFlowsSection />
        <ContractSection />
        <TradingSection />
        <LoginSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
