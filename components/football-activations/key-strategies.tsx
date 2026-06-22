"use client";

import { Search, Megaphone, Zap, BarChart3 } from "lucide-react";

const strategies = [
  {
    icon: Search,
    title: "Audience insight & planning",
    description:
      "Define fan segments and tailor concepts to each club culture.",
  },
  {
    icon: Megaphone,
    title: "Pre\u2011match engagement",
    description:
      "Fan zones, contests and digital build\u2011up before kick\u2011off.",
  },
  {
    icon: Zap,
    title: "Matchday activation",
    description:
      "In\u2011stadium experiences that live where the emotions peak.",
  },
  {
    icon: BarChart3,
    title: "Measurement & reporting",
    description: "Impact dashboards, content recap and ROI analysis.",
  },
];

export default function KeyStrategies() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[75px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px] lg:mb-[16px]">
            Key Activation Strategies
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal leading-[1.6]">
            Golafly activation framework
          </p>
        </div>

        {/* Strategies Card */}
        <div
          className="dark-section border border-[rgba(255,255,255,0.06)] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.7)] overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(133deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.96) 100%)",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] p-[25px] lg:p-[30px]">
            {strategies.map((strategy, index) => {
              const Icon = strategy.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center gap-[8px] text-center"
                >
                  {/* Icon */}
                  <div
                    className="w-[40px] h-[40px] rounded-full flex items-center justify-center mb-[4px]"
                    style={{
                      background:
                        "radial-gradient(circle at center -4950%, #d6ac47 0%, #b78f3a 60%, transparent 100%)",
                    }}
                  >
                    <Icon className="w-[20px] h-[20px] text-brand-gold-main" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lp-text-muted text-[13px] font-semibold">
                    {strategy.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lp-text-subtle text-[12px] font-normal leading-[1.4]">
                    {strategy.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
