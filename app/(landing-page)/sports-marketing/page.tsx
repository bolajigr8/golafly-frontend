import { Metadata } from "next";
import SportsMarketingClient from "./client";

export const metadata: Metadata = {
  title: "Sports Marketing & Football Brand Partnerships | Golafly",
  description: "Connect brands with football audiences through innovative marketing, sponsorships, and global campaigns powered by Golafly.",
};

export default function SportsMarketingPage() {
  return <SportsMarketingClient />;
}
