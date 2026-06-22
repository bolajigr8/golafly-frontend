import React from "react";
import Hero from "@/components/matchday-experiences/hero";
// import Packages from "@/components/matchday-experiences/packages";
import { ProgramsList } from "@/components/trial-showcase/programs-list";
// import StayConnected from "@/components/matchday-experiences/stay-connected";
import { FinalCTA } from "@/components/matchday-experiences/final-cta";
import { BookingBenefits } from "@/components/matchday-experiences/booking-benefits";

const MatchdayExperiencesClient = () => {
  return (
    <div>
      <Hero />
      {/* <Packages /> */}
      <ProgramsList
        categorySlug="football_tourism"
        subcategorySlug="match_day_travel_experiences"
        eyebrow="Matchday Experiences"
        heading={
          <>
            Premium matchday <br /> experiences
          </>
        }
        subheading="Premium matchday packages with VIP hospitality, best-in-class seating, and unforgettable football experiences across top European competitions."
      />
      <BookingBenefits />
      <FinalCTA />
      {/* <StayConnected /> */}
    </div>
  );
};

export default MatchdayExperiencesClient;
