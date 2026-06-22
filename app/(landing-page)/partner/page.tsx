import React from "react";
import { Metadata } from "next";
import PartnerClient from "./client";

export const metadata: Metadata = {
  title: "Partner With Golafly | Football Business & Collaboration Opportunities",
  description: "Partner with Golafly to access global football audiences. Collaborate on events, scouting, travel, and marketing opportunities.",
};

export default function PartnerPage() {
  return <PartnerClient />;
}
