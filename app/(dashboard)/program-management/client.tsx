"use client";

import React from "react";
import { QueryParams, Routes, type ProgramsPageType } from "@/routes";
import { useRouter, useSearchParams } from "next/navigation";
import { TabNav } from "@/components/shared/tab-nav";
import ProgramCategoriesTab from "@/components/dashboard/programs/categories-tab";
import ProgramsTab from "@/components/dashboard/programs/programs-tab";

import { ReusableTab } from "@/components/shared/ReusableTab";

const tabs = [
  { label: "Categories", value: "categories" },
  { label: "Programs", value: "programs" },
];

function ProgramManagementClientInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab =
    (searchParams.get(QueryParams.tab) as ProgramsPageType) || "categories";

  const handleTabChange = (tab: string) => {
    router.push(Routes.programsWithTab(tab as ProgramsPageType));
  };

  return (
    <div className="">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center screen-max-width w-full my-[30px]">
        <ReusableTab
          label="Program Management"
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
        {activeTab === "categories" && <ProgramCategoriesTab />}
        {activeTab === "programs" && <ProgramsTab />}
      </div>
    </div>
  );
}

const ProgramManagementClient = () => <ProgramManagementClientInner />;

export default ProgramManagementClient;
