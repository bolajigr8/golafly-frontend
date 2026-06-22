"use client";

import * as React from "react";
// import { MissionVision } from "@/components/about/mission-vision";
// import { WhatWeDo } from "@/components/about/what-we-do";
// import { Ceo } from "@/components/about/ceo";
import Hero from "@/components/about/hero";
import CreatingAccessible from "@/components/about/creating-accessible";
import VerticalsSection from "@/components/about/vertical-section";
import WhyChooseUs from "@/components/about/why-choose-about";
import Commitment from "@/components/about/commitment";
import Team from "@/components/about/team";
import { FinalCTA } from "@/components/about/final-cta";

export default function AboutClient() {
  return (
    <>
      <Hero />
      <CreatingAccessible />
      <VerticalsSection />
      <WhyChooseUs />
      <Commitment />
      <Team />
      <FinalCTA />
      {/* <MissionVision />
      <WhatWeDo />
      <Ceo /> */}
    </>
  );
}
