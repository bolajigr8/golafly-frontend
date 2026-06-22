import { Suspense } from "react";
import type { Metadata } from "next";
import PlayerRegistrationClient from "./client";

export const metadata: Metadata = {
  title: "Player Registration | Golafly",
  description: "Register as a player with Golafly. Complete your profile and connect with clubs and academies worldwide.",
};

export default function PlayerRegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-[#6f9e00]">
          Loading…
        </div>
      }
    >
      <PlayerRegistrationClient />
    </Suspense>
  );
}
