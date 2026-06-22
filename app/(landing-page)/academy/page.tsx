import React from "react";
import { Metadata } from "next";
import AcademyClient from "./client";

export const metadata: Metadata = {
  title: "Football Academies & Training Programs | Golafly",
  description: "Join elite football academies and training programs worldwide. Develop your skills and access professional pathways with Golafly.",
};

const AcademyPage = () => {
  return <AcademyClient />;
};

export default AcademyPage;
