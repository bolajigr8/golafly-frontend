import React from "react";
import { Metadata } from "next";
import HomeClient from "./client";

export const metadata: Metadata = {
  title: "Golafly – Football Tickets, Travel & Scouting Camps.",
  description:
    "Book football tickets, travel packages, and join elite scouting camps with Golafly. Experience matches or get discovered by professional scouts.",
};

const Home = () => {
  return <HomeClient />;
};

export default Home;
