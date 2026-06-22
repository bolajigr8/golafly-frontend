import { Metadata } from "next";
import FAQClient from "./client";

export const metadata: Metadata = {
  title: "Football FAQs & Support | Golafly",
  description:
    "Find answers to common questions about football tickets, travel, scouting camps, and Golafly services.",
};

export default function FAQPage() {
  return <FAQClient />;
}
