import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustSection from './components/TrustSection';
import FeaturesSection from './components/FeaturesSection';
import ProductPreview from './components/ProductPreview';
import ShowcaseSection from './components/ShowcaseSection';
import IntegrationsSection from './components/IntegrationsSection';
import PricingTeaser from './components/PricingTeaser';
import MetricsSection from './components/MetricsSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import StudioPill from './components/StudioPill';

export default function App() {
  return (
    <div className="noise relative min-h-screen bg-[#080808] text-white overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ProductPreview />
        <FeaturesSection />
        <IntegrationsSection />
        <ShowcaseSection />
        <MetricsSection />
        <TestimonialsSection />
        <PricingTeaser />
        <CTASection />
      </main>
      <Footer />
      <StudioPill />
    </div>
  );
}
