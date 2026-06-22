"use client";

import React, { Suspense } from "react";
import { QueryParams, Routes, type OffersPageType } from "@/routes";
import { useRouter, useSearchParams } from "next/navigation";
import { TabNav } from "@/components/shared/tab-nav";
import OffersOverview from "@/components/dashboard/offers/overview";
import OffersCategories from "@/components/dashboard/offers/categories-tab";
import ApplicationsTab from "@/components/dashboard/offers/applications-tab";

import { ReusableTab } from "@/components/shared/ReusableTab";

const tabs = [
  { label: "Overview", value: "overview" },
  { label: "Categories", value: "categories" },
  { label: "Applications", value: "applications" },
];

function OffersClientInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get(QueryParams.tab) as OffersPageType) || "overview";

  const handleTabChange = (tab: string) => {
    router.push(Routes.offersWithTab(tab as OffersPageType));
  };

  return (
    <div className="">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center screen-max-width w-full my-[30px]  ">
        <ReusableTab
          label="Offers Management"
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
        {activeTab === "overview" && <OffersOverview />}
        {activeTab === "categories" && <OffersCategories />}
        {activeTab === "applications" && <ApplicationsTab />}
      </div>
    </div>
  );
}

const OffersClient = () => (
  <OffersClientInner />
);

export default OffersClient;
