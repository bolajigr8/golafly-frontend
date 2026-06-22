"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Plane, TrendingUp, User } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes, QueryParams, type ProgramType } from "@/routes";
import { FootballTourismForm } from "./football-tourism-form";
import { SportsMarketingForm } from "./sports-marketing-form";
import { PlayerManagementForm } from "./player-management-form";

export default function ApplicationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeProgram =
    (searchParams.get(QueryParams.program) as ProgramType) ||
    "football-tourism";
  const programSubcategoryIdRaw = searchParams.get(
    QueryParams.programSubcategoryId,
  );
  const programSubcategoryId = programSubcategoryIdRaw
    ? Number(programSubcategoryIdRaw)
    : undefined;
  const isProgramApplicantsFlow =
    typeof programSubcategoryId === "number" &&
    !Number.isNaN(programSubcategoryId);

  const tabs = [
    { label: "FOOTBALL TOURISM", value: "football-tourism", icon: Plane },
    { label: "SPORTS MARKETING", value: "sports-marketing", icon: TrendingUp },
    { label: "PLAYER MANAGEMENT", value: "player-management", icon: User },
  ];

  const handleTabChange = (program: string) => {
    const newUrl = isProgramApplicantsFlow
      ? Routes.applyNowWithProgramSubcategory(
          program as ProgramType,
          programSubcategoryId as number,
        )
      : Routes.applyNowWithProgram(program as ProgramType);
    router.push(newUrl);
  };

  const getProgramTitle = () => {
    if (activeProgram === "football-tourism") return "Football Tourism";
    if (activeProgram === "sports-marketing") return "Sports Marketing";
    return "Player Management";
  };

  const getProgramDescription = () => {
    if (activeProgram === "football-tourism")
      return "Join our football tours, club trials, and matchday experiences.";
    if (activeProgram === "sports-marketing")
      return "Partner with us to amplify your brand through sports marketing campaigns.";
    return "Get professional representation and career management for aspiring footballers.";
  };

  return (
    <section className="dark-section relative min-h-screen w-full bg-lp-bg py-[80px] lg:py-[120px]">
      {/* Background Image */}
      {/* <div className="absolute inset-0 z-0">
        <Image
          src="/0769c661416e16614b98ee5840f5a55529246e53.png"
          alt="Apply Now Background"
          fill
          className="object-cover opacity-30"
          priority
        />
      </div> */}

      {/* Green Gradient Overlay */}
      <div
        className="absolute inset-0 z-10"
        // style={{
        //   backgroundImage:
        //     "linear-gradient(rgb(8, 28, 21) 0%, rgba(8, 28, 21, 0.7) 30%, rgba(8, 28, 21, 0.8) 80%, rgb(8, 28, 21) 100%)",
        // }}
      />

      <div className="relative z-20 w-full max-w-[900px] mx-auto px-[20px] lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-[32px] lg:mb-[40px]">
          <h1 className="text-[#b4ff39] text-[36px] lg:text-[48px] font-bold mb-[8px] lg:mb-[12px] uppercase tracking-[2px] lg:tracking-[3px] leading-[1.2]">
            APPLY NOW
          </h1>
          <h2 className="text-lp-text-heading text-[20px] lg:text-[24px] font-normal uppercase tracking-[1px] mb-[12px] lg:mb-[16px] leading-[1.2]">
            APPLY FOR{" "}
            <span
              className="bg-clip-text text-[#b4ff39] font-bold"
              // style={{
              //   backgroundImage:
              //     "linear-gradient(157.542deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
              //   WebkitBackgroundClip: "text",
              //   WebkitTextFillColor: "transparent",
              // }}
            >
              {getProgramTitle().toUpperCase()}
            </span>
          </h2>
          <p className="text-lp-text-muted text-[13px] lg:text-[15px] leading-[1.6] max-w-[700px] mx-auto">
            {getProgramDescription()}
          </p>
        </div>

        {/* Program Tabs */}
        <Tabs
          value={activeProgram}
          onValueChange={handleTabChange}
          className="mb-[24px] lg:mb-[40px]"
        >
          <div className="overflow-x-auto lg:overflow-visible scrollbar-hide mb-[16px] lg:mb-[24px] py-[2px]">
            <TabsList
              className="flex w-full sm:grid sm:grid-cols-3 gap-[8px] sm:gap-[10px] lg:gap-[12px] bg-transparent  p-0 min-w-max sm:min-w-0"
              style={{ height: "auto" }}
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="data-[state=active]:shadow-[0px_4px_15px_0px_rgba(222,176,88,0.3)] rounded-[2px] p-[10px] sm:p-[12px] lg:p-[14px] gap-[6px] lg:gap-[8px] uppercase text-[10px] sm:text-[11px] lg:text-[13px] font-bold tracking-[0.5px] transition-all flex items-center justify-center flex-1 sm:flex-auto whitespace-nowrap"
                    style={
                      activeProgram === tab.value
                        ? {
                            background: "#b4ff39",
                            // backgroundImage:
                            //   "linear-gradient(134.075deg, rgb(34, 139, 34) 0%, rgb(102, 205, 102) 50%, #b4ff39 100%)",
                            color: "#11100d",
                            border: "none",
                            height: "auto",
                          }
                        : {
                            backgroundColor: "rgba(0,0,0,0.5)",
                            color: "#999",
                            border: "1px solid #555",
                            height: "auto",
                          }
                    }
                  >
                    <Icon className="w-[14px] h-[14px] lg:w-[16px] lg:h-[16px]" />
                    <span>{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {/* Subtitle below tabs */}
          <div className="text-center mb-[24px] lg:mb-[32px] px-custom">
            <p className="text-lp-text-subtle text-[11px] sm:text-[12px] lg:text-[14px] leading-[1.6] max-w-[600px] mx-auto">
              {activeProgram === "football-tourism" &&
                "Apply for our football tours, club trials, or matchday experiences around the world."}
              {activeProgram === "sports-marketing" &&
                "Partner with us to amplify your brand through sports marketing campaigns."}
              {activeProgram === "player-management" &&
                "Get professional representation and career management for aspiring footballers."}
            </p>
          </div>

          <div className="max-w-[700px] mx-auto">
            <TabsContent value="football-tourism" className="mt-0">
              <FootballTourismForm />
            </TabsContent>
            <TabsContent value="sports-marketing" className="mt-0">
              <SportsMarketingForm
                programSubcategoryId={
                  isProgramApplicantsFlow
                    ? (programSubcategoryId as number)
                    : undefined
                }
              />
            </TabsContent>
            <TabsContent value="player-management" className="mt-0">
              <PlayerManagementForm
                programSubcategoryId={
                  isProgramApplicantsFlow
                    ? (programSubcategoryId as number)
                    : undefined
                }
              />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
