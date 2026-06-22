"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { TrialOffer } from "../shared/offers/trial-card";
import { MatchdayOffer } from "../shared/offers/matchday-card";
import { VenueOffer } from "../shared/offers/venue-card";

type UnifiedOffer = (TrialOffer | MatchdayOffer | VenueOffer) & {
  typeLabel: string;
};

interface ExploreAllProps {
  trials: TrialOffer[];
  matchdays: MatchdayOffer[];
  venues: VenueOffer[];
}

export const ExploreAllOpportunities = ({
  trials = [],
  matchdays = [],
  venues = [],
}: ExploreAllProps) => {
  // Merge all types into a single rotating list
  const allOffers = useMemo(() => {
    const combined: UnifiedOffer[] = [
      ...trials.map((t) => ({ ...t, typeLabel: "TRIAL" })),
      ...matchdays.map((m) => ({ ...m, typeLabel: "VIP" })),
      ...venues.map((v) => ({ ...v, typeLabel: "TOUR" })),
    ];
    return combined;
  }, [trials, matchdays, venues]);

  const [activeIndex, setActiveIndex] = useState(0);
  const current = allOffers[activeIndex];

  // Auto-rotation logic (8s per your image)
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % allOffers.length);
  }, [allOffers.length]);

  useEffect(() => {
    const timer = setInterval(handleNext, 8000);
    return () => clearInterval(timer);
  }, [handleNext]);

  if (!allOffers.length) return null;

  return (
    <section className="bg-black py-24 px-6 lg:px-20 text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            <span className="text-[#b4ff39] text-sm font-bold tracking-[0.2em] uppercase">
              All Opportunities
            </span>
          </div>
          <h2 className="text-6xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95] max-w-2xl">
            Explore all <br /> opportunities
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10">
          {/* LEFT: Detailed Featured Preview */}
          <div className="relative group rounded-[40px] overflow-hidden bg-[#111111] border border-white/10 p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="relative flex flex-col h-full"
              >
                {/* Hero Image Part */}
                <div className="relative h-[400px] w-full rounded-[30px] overflow-hidden">
                  <Image
                    src={(current as any).image || "/placeholder.jpg"}
                    alt={current.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                  {/* Floating Labels */}
                  <div className="absolute top-6 left-6 flex gap-2">
                    <span className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold border border-white/10 uppercase tracking-widest">
                      {current.countryCode} ·{/* {current.location} */}
                    </span>
                  </div>

                  {current.featured && (
                    <div className="absolute top-6 right-6 bg-[#b4ff39] text-black px-4 py-2 rounded-full text-[10px] font-black flex items-center gap-1.5 uppercase shadow-lg">
                      <Star size={12} fill="black" /> Featured
                    </div>
                  )}
                </div>

                {/* Content Part */}
                <div className="px-6 py-10">
                  <p className="text-[#b4ff39] text-xs font-bold tracking-widest uppercase mb-4">
                    {current.window} Window · Deadline:{" "}
                    {(current as any).deadline || "TBA"}
                  </p>
                  <h3 className="text-4xl font-bold mb-4 tracking-tight">
                    {current.title}
                  </h3>
                  <p className="text-gray-400 text-sm max-w-xl leading-relaxed mb-10">
                    {current.description}
                  </p>

                  {/* Tech Specs Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-white/5">
                    <div>
                      <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                        Location
                      </p>
                      <p className="text-sm font-semibold">
                        {/* {current.location} */}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                        Position
                      </p>
                      <p className="text-sm font-semibold">
                        {(current as any).position || "Standard"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                        Age Band
                      </p>
                      <p className="text-sm font-semibold">
                        {(current as any).ageBand || "U21 - Pro"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                        Deadline
                      </p>
                      <p className="text-sm font-semibold">
                        {(current as any).deadline || "30 Apr 2026"}
                      </p>
                    </div>
                  </div>

                  <button className="mt-6 flex items-center gap-2 bg-[#b4ff39] text-black px-8 py-4 rounded-full font-black text-sm uppercase tracking-tight hover:scale-[1.02] transition-transform active:scale-95">
                    Apply Now <ArrowRight size={18} strokeWidth={3} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Rotating Sidebar List */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center px-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b4ff39]" />
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                  Next in rotation
                </span>
              </div>
              <span className="text-[10px] text-gray-700 font-mono">
                Rotating every 8s — {activeIndex + 1}/{allOffers.length}
              </span>
            </div>

            <div className="space-y-3">
              {allOffers.map((offer, index) => (
                <button
                  key={offer.id}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left p-6 rounded-[24px] border transition-all duration-500 group relative ${
                    activeIndex === index
                      ? "bg-[#111111] border-[#b4ff39]/40 ring-1 ring-[#b4ff39]/20"
                      : "bg-transparent border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <span className="bg-white/5 px-2 py-1 rounded text-[10px] font-bold text-gray-500 border border-white/5 uppercase">
                        {offer.countryCode}
                      </span>
                      <div>
                        <h4
                          className={`text-sm font-bold tracking-tight mb-1 transition-colors ${
                            activeIndex === index
                              ? "text-white"
                              : "text-gray-500"
                          }`}
                        >
                          {offer.title}
                        </h4>
                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">
                          {/* {offer.location}  */}· {offer.window}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`text-[9px] font-black px-3 py-1 rounded-md transition-all ${
                          activeIndex === index
                            ? "bg-[#b4ff39] text-black shadow-[0_0_12px_rgba(180,255,57,0.3)]"
                            : "bg-white/5 text-gray-600"
                        }`}
                      >
                        {offer.typeLabel}
                      </span>
                      <ArrowRight
                        size={14}
                        className={`transition-all duration-300 ${
                          activeIndex === index
                            ? "translate-x-0 opacity-100 text-[#b4ff39]"
                            : "-translate-x-4 opacity-0"
                        }`}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
