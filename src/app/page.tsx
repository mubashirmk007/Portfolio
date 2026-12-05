import HeroStage from "@/components/HeroStage";
import WhatIDo from "@/components/WhatIDo";
import Career from "@/components/Career";
import Work from "@/components/Work";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="relative z-10">
        <HeroStage />
        <WhatIDo />
        <Career />
        <Work />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
