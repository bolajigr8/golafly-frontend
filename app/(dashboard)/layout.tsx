"use client";

import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { useState, Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className={`font-sans flex min-h-screen w-full bg-dash-bg`}>
      <AppSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex flex-col flex-1 min-w-0 bg-dash-surface">
        <Suspense fallback={<div className="h-16 border-b border-dash-border bg-dash-bg/80 animate-pulse" />}>
          <DashboardHeader onMenuClick={() => setMobileOpen(true)} />
        </Suspense>
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="mx-auto w-full max-w-7xl px-4 lg:px-8 py-4">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
