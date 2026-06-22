import React from "react";
import { Bolt, Star, Users } from "lucide-react";

const benefits = [
  {
    title: "Train & Compete in Organized Teams",
    description:
      "Players train and compete in structured, organized teams within a professional camp environment.",
    icon: Bolt,
  },
  {
    title: "Evaluated by Professional Scouts",
    description:
      "Every camp includes professional scouts, academy representatives, and club networks evaluating player performance.",
    icon: Users,
  },
  {
    title: "Real Football Opportunities",
    description:
      "Top players gain access to real opportunities — trials, placements, and connections to advance their football careers.",
    icon: Star,
  },
];

export function WhatIsSection() {
  return (
    <section className="bg-lp-bg-alt py-20 lg:py-24 relative w-full overflow-hidden">
      <div className="container-custom px-custom">
        <div className="flex flex-col gap-[48px]">
          <div>
            <p className="text-brand-gold-main text-[11px] tracking-[0.35em] uppercase mb-3">
              About The Program
            </p>
            <h2 className="font-bold text-lp-text-heading text-[34px] lg:text-[52px] leading-[1.02] uppercase">
              What is the Golafly
              <span className="block italic normal-case text-brand-gold-main font-medium text-[28px] lg:text-[40px]">
                Global Scouting Camp?
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="size-12 shrink-0 bg-lp-bg-card border border-lp-border flex items-center justify-center">
                    <benefit.icon className="size-5 text-brand-gold-main" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lp-text-heading text-[16px] uppercase tracking-wide mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-lp-text-muted text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative h-[320px] border border-lp-border bg-gradient-to-br from-brand-green-main/80 to-brand-green-main/40 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,184,16,0.12),transparent_60%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[76%] h-[62%] border-2 border-brand-gold-main/35 flex items-center justify-center">
                  <div className="size-20 rounded-full border-2 border-brand-gold-main/30" />
                </div>
              </div>
              <p className="absolute bottom-4 left-4 text-brand-gold-main text-[11px] tracking-[0.25em] uppercase">
                Professional Talent Discovery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
