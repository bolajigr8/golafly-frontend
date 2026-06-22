import React from "react";
import { Metadata } from "next";
import FootballTourismClient from "./client";

export const metadata: Metadata = {
  title: "Golafly: Football tourism worldwide.",
  description:
    "Travel the world through football. Join club trials, attend matches, and experience iconic stadiums with Golafly's football tourism programs.",
};

const FootballTourismPage = () => {
  return <FootballTourismClient />;
};

export default FootballTourismPage;
