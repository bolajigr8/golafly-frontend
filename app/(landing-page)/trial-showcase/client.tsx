"use client";

import Hero from "@/components/trial-showcase/hero";
import Packages from "@/components/trial-showcase/packages";
import Features from "@/components/trial-showcase/features";
import ExploreSection from "@/components/home/ExploreSection";
import CallToAction from "@/components/trial-showcase/call-to-action";
import { ShowcaseRegistration } from "@/components/trial-showcase/showcase-registration";
import { ProgramsList } from "@/components/trial-showcase/programs-list";
import { ScoutingNetwork } from "@/components/trial-showcase/scouting-network";
import { SuccessStories } from "@/components/trial-showcase/success-stories";
import { FinalCTA } from "@/components/trial-showcase/final-cta";
import { Chance } from "@/components/trial-showcase/chance";

export default function EliteClient() {
  return (
    <main>
      <Hero />
      <ProgramsList
        categorySlug="football_tourism"
        subcategorySlug="trial_showcase_tours"
      />
      {/* <ShowcaseRegistration />
      <ExploreSection categorySlug="football_tourism" heading="Trial Showcase" /> */}
      <ScoutingNetwork />
      <SuccessStories />
      <Chance />
      <FinalCTA />
      {/* <Packages />
      <Features />
      <CallToAction /> */}
    </main>
  );
}
