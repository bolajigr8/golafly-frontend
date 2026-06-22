import React from "react";
import Hero from "@/components/football-tourism/hero";
import ToursInclude from "@/components/football-tourism/tours-include";
import Programs from "@/components/football-tourism/programs";
import ExploreSection from "@/components/home/ExploreSection";
import { ManagedServices } from "@/components/football-tourism/ManagedServices";
import { FinalCTA } from "@/components/football-tourism/FinalCTA";

const FootballTourismClient = () => {
  return (
    <div>
      <Hero />
      <Programs />
      {/* <ExploreAllOpportunities /> */}
      <ManagedServices />
      <ExploreSection categorySlug="football_tourism" />
      <FinalCTA />
      {/* <ToursInclude /> */}
    </div>
  );
};

export default FootballTourismClient;
