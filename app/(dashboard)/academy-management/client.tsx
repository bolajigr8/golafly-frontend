"use client";

import React, { Suspense } from "react";
import { QueryParams, Routes, type AcademyPageType } from "@/routes";
import { useRouter, useSearchParams } from "next/navigation";
import { TabNav } from "@/components/shared/tab-nav";
import AcademyOverview from "@/components/dashboard/academy/overview";
import AcademyEntries from "@/components/dashboard/academy/entry";

import { ReusableTab } from "@/components/shared/ReusableTab";

const tabs = [
  { label: "Overview", value: "overview" },
  { label: "Registrations", value: "entry" },
];

function AcademyClientInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab =
    (searchParams.get(QueryParams.tab) as AcademyPageType) || "overview";

  const handleTabChange = (tab: string) => {
    router.push(Routes.academyWithTab(tab as AcademyPageType));
  };

  return (
    <div className="">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center screen-max-width w-full my-[30px] ">
        <ReusableTab
          label="Academy Management"
          isActive={false}
          textClassName="my-0 block self-start"
          className="text-dash-text font-medium text-xl"
        />
        <div className="mt-4 lg:mt-0 lg:w-fit">
          <TabNav
            tabs={tabs}
            currentTab={activeTab}
            setCurrentTab={handleTabChange}
            
          />
        </div>
      </div>

      {/* Tab content */}
      <div className="w-full">
        {activeTab === "overview" && <AcademyOverview />}
        {activeTab === "entry" && <AcademyEntries />}
      </div>
    </div>
  );
}

const AcademyClient = () => (
  <AcademyClientInner />
);

export default AcademyClient;
