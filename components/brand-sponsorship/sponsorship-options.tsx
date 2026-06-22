"use client";

import { Check } from "lucide-react";

const leftOptions = [
  "Front-of-Shirt Sponsorship",
  "Sleeve Sponsorship",
  "Training Kit Branding",
  "Matchday Content Sponsorship",
];

const rightOptions = [
  "Pant-of-Shirt Sponsorship",
  "Stadium Perimeter Advertising",
  "Digital Partnership Campaigns",
];

export default function SponsorshipOptions() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        <div className="max-w-[1000px] mx-auto">
          {/* Section Title */}
          <div className="text-center mb-[40px] lg:mb-[60px]">
            <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase">
              Available Sponsorship Options
            </h2>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[80px] gap-y-[8px] mb-[40px]">
            {/* Left Column */}
            <div className="flex flex-col gap-[8px]">
              {leftOptions.map((option, idx) => (
                <div key={idx} className="flex items-center gap-[8px]">
                  <div className="bg-[rgba(0,0,0,0.8)] border border-[#d6ac47] rounded-full w-[18px] h-[18px] min-w-[18px] flex items-center justify-center">
                    <Check className="w-[12px] h-[12px] text-[#d6ac47]" />
                  </div>
                  <span className="text-lp-text-muted text-[14px] lg:text-[16px] font-normal">
                    {option}
                  </span>
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-[8px] mt-[8px] md:mt-0">
              {rightOptions.map((option, idx) => (
                <div key={idx} className="flex items-center gap-[8px]">
                  <div className="bg-[rgba(0,0,0,0.8)] border border-[#d6ac47] rounded-full w-[18px] h-[18px] min-w-[18px] flex items-center justify-center">
                    <Check className="w-[12px] h-[12px] text-[#d6ac47]" />
                  </div>
                  <span className="text-lp-text-muted text-[14px] lg:text-[16px] font-normal">
                    {option}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center">
            <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal">
              Packages can be customized based on brand needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
