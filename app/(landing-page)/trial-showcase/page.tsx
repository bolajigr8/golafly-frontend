import { Metadata } from "next";
import EliteClient from "./client";

export const metadata: Metadata = {
  title: "Football Trials & Showcase Camps | Get Scouted | Golafly",
  description: "Join professional football trials and showcase your talent to scouts and clubs. Get discovered through Golafly's global scouting network.",
};

export default function ElitePage() {
  return <EliteClient />;
}
