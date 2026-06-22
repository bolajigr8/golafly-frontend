import React from "react";
import { Metadata } from "next";
import IconicVenuesClient from "./client";

export const metadata: Metadata = {
  title: "Iconic Football Stadium Tours & Travel | Golafly",
  description:
    "Explore the world's most iconic football stadiums and cities. Enjoy immersive football tours and unforgettable travel experiences with Golafly.",
};

const IconicVenuesPage = () => {
  return <IconicVenuesClient />;
};

export default IconicVenuesPage;
