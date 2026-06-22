import React from "react";
import { Metadata } from "next";
import MatchdayExperiencesClient from "./client";

export const metadata: Metadata = {
  title: "Football Matchday Experiences & Tickets | Golafly",
  description:
    "Book unforgettable football matchday experiences with tickets, premium seating, and travel packages. Enjoy the game like never before with Golafly.",
};

const MatchdayExperiencesPage = () => {
  return <MatchdayExperiencesClient />;
};

export default MatchdayExperiencesPage;
