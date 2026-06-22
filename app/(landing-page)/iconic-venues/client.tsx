import React from "react";
import Hero from "@/components/iconic-venues/hero";
import { ProgramsList } from "@/components/trial-showcase/programs-list";
import { FinalCTA } from "@/components/iconic-venues/final-cta";
import { StadiumShowcase } from "@/components/iconic-venues/stadium-showcase";

const IconicVenuesClient = () => {
  return (
    <div>
      <Hero />
      {/* <StadiumShowcase /> */}
      <ProgramsList
        categorySlug="football_tourism"
        subcategorySlug="iconic_football_venues"
        eyebrow="Iconic Venues"
        heading={
          <>
            Walk through <br /> football&apos;s cathedrals
          </>
        }
        subheading="Step inside the world's most legendary stadiums with curated tours, behind-the-scenes access, and exclusive matchday vantage points."
      />
      {/* <Offers variant="venues" /> */}
      <FinalCTA />
    </div>
  );
};

export default IconicVenuesClient;
