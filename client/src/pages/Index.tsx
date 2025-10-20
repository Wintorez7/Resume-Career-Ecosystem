import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DashboardPreview from "@/components/DashboardPreview";
import TechnologySection from "@/components/TechnologySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <DashboardPreview />
        <TechnologySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
