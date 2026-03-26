import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import TrustStrip from "../components/home/TrustStrip";
import ServicesGrid from "../components/home/ServicesGrid";
import FeatureShowcase from "../components/home/FeatureShowcase";
import TrackingCTA from "../components/home/TrackingCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f4f8ff] text-slate-900">
      <Navbar />
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <FeatureShowcase />
      <TrackingCTA />
      <Footer />
    </main>
  );
}