"use client";

import Hero from "@/components/sports-marketing/hero";
// import MarketingOffers from "@/components/sports-marketing/marketing-offers";
// import CallToAction from "@/components/sports-marketing/call-to-action";
// import LandingCategorySection from "@/components/program/landing-category-section";
import { MarketingStats } from "@/components/sports-marketing/marketing-stats";
import { FanEngagementServices } from "@/components/sports-marketing/fan-engagement";
import { FinalCTA } from "@/components/sports-marketing/final-cta";

export default function SportsMarketingClient() {
  return (
    <main>
      <Hero />
      <MarketingStats />
      <FanEngagementServices />
      <FinalCTA />
      {/* <LandingCategorySection
        categorySlug="sports_marketing"
        fallbackTitle="Sports Marketing Program"
      />
      <MarketingOffers />
      <CallToAction /> */}
    </main>
  );
}
