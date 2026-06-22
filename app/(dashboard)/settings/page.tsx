import React, { Suspense } from "react";
import SettingsClient from "./client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings | Dashboard",
  description: "Manage your account settings and preferences",
};

const SettingsPage = () => {
  return (
    <Suspense fallback={<div className="p-8 text-dash-text-dim text-sm italic">Loading Settings...</div>}>
      <SettingsClient />
    </Suspense>
  );
};

export default SettingsPage;
