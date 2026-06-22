import React from "react";
import Hero from "@/components/brand-sponsorship/hero";
import SponsorshipSolutions from "@/components/brand-sponsorship/sponsorship-solutions";
import HowWeWork from "@/components/brand-sponsorship/how-we-work";
import SponsorshipOptions from "@/components/brand-sponsorship/sponsorship-options";
import GetInTouch from "@/components/brand-sponsorship/get-in-touch";

const BrandSponsorshipClient = () => {
  return (
    <div>
      <Hero />
      <SponsorshipSolutions />
      <HowWeWork />
      <SponsorshipOptions />
      <GetInTouch />
    </div>
  );
};

export default BrandSponsorshipClient;
