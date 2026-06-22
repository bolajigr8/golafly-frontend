"use client";

import React from "react";
import { LegalSidebar, SidebarItem } from "./sidebar";

interface LegalLayoutProps {
  sidebarTitle: string;
  sidebarItems: SidebarItem[];
  intro?: React.ReactNode;
  children: React.ReactNode;
}

export function LegalLayout({
  sidebarTitle,
  sidebarItems,
  intro,
  children,
}: LegalLayoutProps) {
  return (
    <section className="w-full bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6 pb-24 pt-4 lg:pt-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Sidebar */}
          <LegalSidebar title={sidebarTitle} items={sidebarItems} />

          {/* Body */}
          <div className="flex-1 min-w-0 flex flex-col gap-14">
            {intro && (
              <div className="space-y-4 text-[15px] md:text-[16px] leading-relaxed text-gray-600 dark:text-gray-400">
                {intro}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
