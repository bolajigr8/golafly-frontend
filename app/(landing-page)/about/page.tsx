import { Metadata } from "next";
import AboutClient from "./client";

export const metadata: Metadata = {
  title: "About Golafly | Football Experiences & Scouting Platform",
  description: "Learn about Golafly's mission to connect fans and players through football travel, experiences, and global scouting opportunities.",
};

export default function AboutPage() {
  return <AboutClient />;
}
