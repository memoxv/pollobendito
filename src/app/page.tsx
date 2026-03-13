import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuGrid from "@/components/MenuGrid";
import ValueProp from "@/components/ValueProp";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ValueProp />
      <MenuGrid />
      <Reviews />
      <Footer />
      <StickyCTA />
    </main>
  );
}
