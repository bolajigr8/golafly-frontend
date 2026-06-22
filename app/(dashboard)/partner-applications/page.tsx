import React, { Suspense } from "react";
import PartnerApplicationsClient from "./client";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner Applications | Dashboard",
  description: "Manage scouting partner applications",
};

export default function PartnerApplicationsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-dash-text-dim text-sm italic">Loading Applications...</div>}>
      <PartnerApplicationsClient />
    </Suspense>
  );
}
