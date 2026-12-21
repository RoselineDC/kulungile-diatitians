
import HeroCarousel from "@/components/layout/HeroCarousel";
import ServicesSection from "@/components/layout/ServicesSection";
import PathToBetterHealth from "@/components/layout/PathToBetterHealth";
import About from "@/components/layout/About";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <ServicesSection />
      <PathToBetterHealth />
      <About />
    </>
  );
}
