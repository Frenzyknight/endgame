import { Hero } from "@/components/sections/Hero";
import { ProductSection } from "@/components/product/ProductSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { KitComparison } from "@/components/sections/KitComparison";
import { Benefits } from "@/components/sections/Benefits";
import { FAQ } from "@/components/sections/FAQ";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductSection />
      <TrustBar />
      <HowItWorks />
      <KitComparison />
      <Benefits />
      <FAQ />
      <InstagramSection />
      <FinalCTA />
    </>
  );
}
