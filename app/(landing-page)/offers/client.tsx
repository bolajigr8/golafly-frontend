"use client";

import Hero from "@/components/offers/hero";
import OffersSection from "@/components/offers/offers-section";
import { OfferProcess } from "@/components/offers/offer-process";
import { FinalCTA } from "@/components/offers/final-cta";

const OfferClient = () => {
  return (
    <div>
      <Hero />
      <OffersSection />
      <OfferProcess />
      <FinalCTA />
    </div>
  );
};

export default OfferClient;
