import React from "react";
import { Metadata } from "next";
import OfferClient from "./client";

export const metadata: Metadata = {
  title: "Football Travel Deals & Exclusive Offers | Golafly",
  description:
    "Discover exclusive football travel deals, match tickets, and program offers. Save on unforgettable experiences with Golafly.",
};

const Offer = () => {
  return <OfferClient />;
};

export default Offer;
