"use client";

import React from "react";
import { PartnerHero } from "@/components/partner/hero";
import { WhatIsSection } from "@/components/partner/what-is-section";
import { HowItWorksSection } from "@/components/partner/how-it-works-section";
import { WhyPartnerSection } from "@/components/partner/why-partner-section";
import { ScoutsSection } from "@/components/partner/scouts-section";

export default function PartnerClient() {
  return (
    <main className="bg-lp-bg min-h-screen relative w-full flex flex-col items-stretch overflow-x-hidden">
      {/* Section 1: Hero */}
      <PartnerHero />

      {/* Section 2: What Is Global Scouting Camp */}
      <WhatIsSection />

      {/* Section 3: How It Works */}
      <HowItWorksSection />

      {/* Section 4: Why Partner With Us */}
      <WhyPartnerSection />

      {/* Section 5: Scouts + Final CTA */}
      <ScoutsSection />
    </main>
  );
}

