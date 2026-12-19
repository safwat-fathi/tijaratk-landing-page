import { CTA } from "@/app/[locale]/(home)/components/CTA";
import { Features } from "@/app/[locale]/(home)/components/Features";
import { Hero } from "@/app/[locale]/(home)/components/Hero";
import { HowItWorks } from "@/app/[locale]/(home)/components/HowItWorks";
import { Pricing } from "@/lib/components/Pricing";

import { FinalCTA } from "./components/FinalCTA";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
      <Pricing />
      <FinalCTA />
    </div>
  );
};

export default Home;
