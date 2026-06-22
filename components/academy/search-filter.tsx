"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const LOCATIONS = ["All Locations", "Spain", "Portugal", "Germany", "Italy"];
const DURATIONS = ["1 Week", "2 Weeks", "1 Month", "3 Months", "6 Months"];

export default function SearchFilter() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [duration, setDuration] = useState("1 Week");
  const [priceRange] = useState<[number, number]>([500, 6000]);
  const [withAccommodation, setWithAccommodation] = useState(true);
  const [allAgeGroups, setAllAgeGroups] = useState(true);

  return (
    <div className="container-custom px-custom w-full lg:-mt-20 -mt-10 relative z-10">

      <div className="bg-acad-filter-bg rounded-lg shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] p-5 relative overflow-hidden">
        {/* In Progress Notice */}
        <div className="absolute top-0 left-0 w-full h-full bg-acad-filter-bg/60 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center text-center p-4">
          <div className="bg-brand-gold-main/20 border border-brand-gold-main text-brand-gold-main px-4 py-1.5 rounded-full mb-3 shadow-[0px_4px_15px_0px_rgba(238,181,91,0.2)]">
            <span className="text-[10px] font-bold uppercase tracking-[1px]">
              Filters Under Development
            </span>
          </div>
          <p className="text-acad-text-heading text-sm font-semibold max-w-[280px]">
            The price range and other filter metrics are currently being
            updated for accuracy.
          </p>
        </div>

        {/* Filter Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* City or Academy Search */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] text-acad-text-subtle">
              City or Academy
            </label>
            <input
              type="text"
              placeholder="City or Academy"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-acad-filter-border rounded p-3 text-sm text-acad-text bg-acad-input-bg focus:outline-none focus:border-brand-gold-main"
            />
          </div>

          {/* Location */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] text-acad-text-subtle">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-acad-filter-border rounded p-3 text-sm text-acad-text bg-acad-select-bg focus:outline-none focus:border-brand-gold-main appearance-none cursor-pointer"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] text-acad-text-subtle">
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border border-acad-filter-border rounded p-3 text-sm text-acad-text bg-acad-select-bg focus:outline-none focus:border-brand-gold-main appearance-none cursor-pointer"
            >
              {DURATIONS.map((dur) => (
                <option key={dur} value={dur}>
                  {dur}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] text-acad-text-subtle">
              Price Range
            </label>
            <div className="pt-1">
              <div className="relative h-1 bg-brand-gold-dark rounded-full">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 size-4 bg-brand-gold-dark rounded-full cursor-pointer" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 size-4 bg-brand-gold-dark rounded-full cursor-pointer" />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm font-bold text-acad-text">
                  € {priceRange[0].toLocaleString()} - »
                </span>
                <span className="text-sm font-bold text-acad-text">
                  € {priceRange[1].toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-5 gap-4">
          <div className="flex gap-5 items-center">
            {/* With Accommodation */}
            <label className="flex items-center gap-2 cursor-pointer">
              <button
                type="button"
                onClick={() => setWithAccommodation(!withAccommodation)}
                className={`size-4 rounded-[3px] border flex items-center justify-center transition-colors ${
                  withAccommodation
                    ? "bg-brand-gold-main border-brand-gold-main"
                    : "border-acad-check-border bg-acad-input-bg"
                }`}
              >
                {withAccommodation && <Check className="size-3 text-white" />}
              </button>
              <span className="text-sm text-acad-text">With Accommodation</span>
            </label>

            {/* All Age Groups */}
            <label className="flex items-center gap-2 cursor-pointer">
              <button
                type="button"
                onClick={() => setAllAgeGroups(!allAgeGroups)}
                className={`size-4 rounded-[3px] border flex items-center justify-center transition-colors ${
                  allAgeGroups
                    ? "bg-brand-gold-main border-brand-gold-main"
                    : "border-acad-check-border bg-acad-input-bg"
                }`}
              >
                {allAgeGroups && <Check className="size-3 text-white" />}
              </button>
              <span className="text-sm text-acad-text">All Age Groups</span>
            </label>
          </div>

          {/* Search Button */}
          <button type="button" className="btn-primary">
            SEARCH ACADEMIES
          </button>
        </div>
      </div>
    </div>
  );
}
