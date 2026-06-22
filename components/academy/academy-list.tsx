import React from "react";
import AcademyCard from "./academy-card";
import { useGetAcademiesLanding } from "@/hooks/useGetAcademies";
import { Loader2 } from "lucide-react";

export default function AcademyList() {
  const { data: academiesData, isLoading } = useGetAcademiesLanding();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-acad-bg">
        <Loader2 className="size-8 text-acad-gold animate-spin mb-4" />
        <p className="text-acad-text-subtle">Loading top academies...</p>
      </div>
    );
  }

  const academies = academiesData?.data || [];

  return (
    <section id="academies" className="bg-acad-bg py-16">
      <div className="container-custom px-custom">
        {/* Heading */}
        <h2 className="text-[32px] font-bold text-acad-text-heading mb-4">
          Top Football Academies
        </h2>
        <p className="text-lg text-acad-text-muted mb-10">
          Browse and apply to leading football academies for short-term stays (1
          week to 6 months).
        </p>

        {/* Academy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {academies.length > 0 ? (
            academies.map((academy) => (
              <AcademyCard key={academy.id} academy={academy} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-acad-text-muted border border-dashed border-acad-card-border rounded-xl">
              No academies found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
