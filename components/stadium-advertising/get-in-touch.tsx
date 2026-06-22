"use client";

import Link from "next/link";
import { Shield, Crown, Globe, Trophy } from "lucide-react";
import { Routes } from "@/routes";

const partners = [
  { icon: Shield, name: "UNITED" },
  { icon: Crown, name: "REAL" },
  { icon: Globe, name: "FIFA" },
  { icon: Trophy, name: "BUNDESLIGA" },
];

export default function GetInTouch() {
  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Diamond Divider */}
        <div className="flex items-center justify-center gap-3 mb-[40px]">
          <div className="w-2 h-2 bg-brand-gold-main rotate-45" />
        </div>

        {/* Section Header */}
        <div className="text-center mb-[24px]">
          <h2 className="text-brand-gold-main text-[20px] lg:text-[24px] font-bold uppercase tracking-[1px] mb-[14px]">
            Our Stadium Advertising Process
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[15px] leading-[1.5] max-w-[600px] mx-auto">
            Increase your brand&apos;s visibility and impact with strategic
            stadium advertising solutions from Golafly.
          </p>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-center mb-[60px] lg:mb-[80px]">
          <Link
            href={Routes.applyNowWithProgramSubcategory("sports-marketing", 5)}
            className="btn-primary"
          >
            GET IN TOUCH
          </Link>
        </div>

        {/* Partner Logos */}
        <div className="border-t border-lp-border pt-[40px]">
          <div className="flex items-center justify-center gap-[40px] lg:gap-[60px] flex-wrap">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center gap-[8px] opacity-40"
              >
                <partner.icon className="w-[28px] h-[28px] lg:w-[32px] lg:h-[32px] text-lp-text-heading" />
                <span className="text-lp-text-heading text-[18px] lg:text-[24px] font-bold">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
