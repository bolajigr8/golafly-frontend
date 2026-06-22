"use client";

import Hero from "@/components/player-management/hero";
import WhyChoose from "@/components/player-management/why-choose";
import LandingCategorySection from "@/components/program/landing-category-section";
import { CareerCommitment } from "@/components/player-management/commitment";
import { CompanyCommitment } from "@/components/player-management/CompanyCommitment";
import { FinalCTA } from "@/components/player-management/FinalCTA";

export default function PlayerManagementClient() {
  return (
    <main>
      <Hero />
      <CareerCommitment />
      <CompanyCommitment />
      <FinalCTA />
      {/* <LandingCategorySection
        categorySlug="player_management"
        fallbackTitle="Player Management Program"
      />
      <Offers programCategorySlug="player_management" />
      <WhyChoose /> */}
    </main>
  );
}
