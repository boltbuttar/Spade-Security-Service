import AreasAndContact from "@/components/AreasAndContact";
import Hero from "@/components/Hero";
import HiringBand from "@/components/HiringBand";
import Polaroids from "@/components/Polaroids";
import Preloader from "@/components/Preloader";
import Presence from "@/components/Presence";
import ServiceList from "@/components/ServiceList";
import StickerCTA from "@/components/StickerCTA";
import WhatWeDo from "@/components/WhatWeDo";
import Why from "@/components/Why";

export default function Home() {
  return (
    <main id="main">
      <Preloader />
      <Hero />
      <WhatWeDo />
      <ServiceList />
      <Presence />
      <Why />
      <Polaroids />
      <HiringBand />
      <StickerCTA />
      <AreasAndContact />
    </main>
  );
}
