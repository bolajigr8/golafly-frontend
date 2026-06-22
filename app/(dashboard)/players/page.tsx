import React, { Suspense } from "react";
import { Metadata } from "next";
import PlayersClient from "./client";

export const metadata: Metadata = {
  title: "Players | Dashboard",
  description: "Manage registered players",
};

export default function PlayersPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-dash-text-dim text-sm italic">Loading Players...</div>
      }
    >
      <PlayersClient />
    </Suspense>
  );
}
