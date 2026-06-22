"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { Venue } from "@/lib/venues-data";

interface VenueHeroProps {
  venue: Venue;
}

export default function VenueHero({ venue }: VenueHeroProps) {
  return (
    <section className="dark-section relative w-full flex flex-col">
      <div className="relative w-full h-[500px] flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Image
            src={venue.image}
            alt={venue.name}
            fill
            className="object-cover opacity-60"
            priority
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.3)] to-[#12100e]" />

        {/* Content */}
        <div className="relative container-custom px-custom w-full z-10">
          <div className="flex flex-col items-start max-w-[900px]">
            {/* Tour dates */}
            <p className="text-lp-text text-[14px] opacity-90 mb-3">
              Tour · {venue.tourDates}
            </p>

            {/* Title */}
            <h1 className="text-[32px] lg:text-[56px] font-bold leading-tight uppercase mb-4">
              <span className="text-brand-gold-main">
                {venue.name} 
              </span>
            </h1>

            {/* Cities */}
            <p className="text-lp-text text-[16px] lg:text-[20px]">
              {venue.cities}
            </p>
          </div>

          {/* Price Badge - Desktop */}
          <div className="hidden lg:flex absolute right-[60px] top-1/2 -translate-y-1/2">
            <div className="flex items-center gap-3 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] border border-brand-gold-main rounded-[4px] px-6 py-3.5 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.5)]">
              <span className="text-brand-gold-main text-[20px] font-bold">
                {venue.currency} {venue.costNumeric.toLocaleString()}
              </span>
              <span className="text-lp-text-subtle text-[14px]">
                {venue.currency === "NGN" ? "" : ""}
              </span>
              <ChevronRight className="w-5 h-5 text-lp-text-subtle" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
