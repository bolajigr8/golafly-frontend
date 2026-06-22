"use client";

import React from "react";
import Hero from "@/components/academy/hero";
import TopTierTraining from "@/components/academy/top-tier-training";
import { FinalCTA } from "@/components/academy/final-cta";

const AcademyClient = () => {
  return (
    <main>
      <Hero />
      <TopTierTraining />
      <FinalCTA />
    </main>
  );
};

export default AcademyClient;
