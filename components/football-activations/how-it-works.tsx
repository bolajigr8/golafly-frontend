"use client";

import {
  Search,
  ClipboardList,
  Settings,
  Volume2,
  FileText,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description: "Define brand goals & audience insights.",
  },
  {
    icon: ClipboardList,
    title: "Planning",
    description: "Custom activation strategy & concept.",
  },
  {
    icon: Settings,
    title: "Implementation",
    description: "On\u2011site & digital execution.",
  },
  {
    icon: Volume2,
    title: "Amplification",
    description: "Social & content amplification.",
  },
  {
    icon: FileText,
    title: "Reporting",
    description: "Impact & performance analysis.",
  },
  {
    icon: TrendingUp,
    title: "ROI",
    description: "Learnings to scale your next season.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[75px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px] lg:mb-[16px]">
            How It Works
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal leading-[1.6]">
            A clear pathway from first briefing to post&#x2011;match reporting.
          </p>
        </div>

        {/* Steps - Desktop */}
        <div className="hidden lg:block pt-[16px]">
          <div className="relative flex items-start justify-between px-[12px]">
            {/* Connecting Line */}
            <div
              className="absolute h-px left-[40px] right-[40px] top-[22px] opacity-60"
              style={{
                background:
                  "linear-gradient(to right, rgba(214,172,71,0), #d6ac47 50%, rgba(214,172,71,0))",
              }}
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col gap-[8px] items-center w-[120px] relative z-10"
                >
                  {/* Icon Circle */}
                  <div className="bg-[rgba(0,0,0,0.9)] border-2 border-[#d6ac47] rounded-full w-[44px] h-[44px] flex items-center justify-center">
                    <Icon className="w-[20px] h-[20px] text-brand-gold-main" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lp-text-muted text-[13px] font-semibold text-center">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lp-text-subtle text-[12px] font-normal leading-[1.3] text-center">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Steps - Mobile (Vertical) */}
        <div className="lg:hidden pt-[16px]">
          <div className="relative flex flex-col items-start gap-[24px] pl-[16px]">
            {/* Vertical Connecting Line */}
            <div
              className="absolute w-px left-[37px] top-[24px] bottom-[24px] opacity-60"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(214,172,71,0), #d6ac47 20%, #d6ac47 80%, rgba(214,172,71,0))",
              }}
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-[16px] relative z-10"
                >
                  {/* Icon Circle */}
                  <div className="bg-[rgba(0,0,0,0.9)] border-2 border-[#d6ac47] rounded-full w-[44px] h-[44px] min-w-[44px] flex items-center justify-center">
                    <Icon className="w-[20px] h-[20px] text-brand-gold-main" />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-lp-text-muted text-[13px] font-semibold">
                      {step.title}
                    </h3>
                    <p className="text-lp-text-subtle text-[12px] font-normal leading-[1.3] mt-[2px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
