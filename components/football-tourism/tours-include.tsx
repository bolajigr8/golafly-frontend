"use client";

import Image from "next/image";
import Link from "next/link";
import { Shield, Globe, Building, Ticket, Plane } from "lucide-react";
import { Routes } from "@/routes";

export default function ToursInclude() {
  return (
    <section className="dark-section relative w-full bg-[#1a201c]">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full h-[495px]">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/golafly/FTH3.png"
            alt="Football Player"
            fill
            className="object-cover"
            style={{ objectPosition: "center 12.62%" }}
          />
        </div>

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(17, 20, 18, 0.95) 0%, rgba(17, 20, 18, 0.7) 40%, rgba(17, 20, 18, 0) 100%)",
          }}
        />

        {/* Content Container */}
        <div className="relative px-custom h-full w-full flex items-center">
          <div className="container-custom w-full">
            <div className="flex flex-col  gap-12 w-[600px] max-w-[600px]">
              {/* Heading */}
              <div className="flex flex-col">
                <h2 className="text-[42px] border-b-2 pb-2 border-brand-gold-main font-semibold uppercase tracking-[1px] leading-[normal]">
                  <p className="mb-0 text-lp-text-heading">
                    WHAT OUR TOURS{" "}
                    <span className="text-brand-gold-main">INCLUDE</span>
                  </p>
                </h2>
              </div>

              {/* Features Grid */}
              <div className="relative w-full h-[168px]">
                {/* Row 1 - Left: Pro Club Trial Matches */}
                <div className="absolute left-0 top-0 flex gap-4 items-center py-1">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Shield className="size-8 text-brand-gold-main" />
                  </div>
                  <p className="text-lp-text text-[16px] font-semibold leading-[normal]">
                    Pro Club Trial Matches
                  </p>
                </div>

                {/* Row 1 - Right: International Competitions */}
                <div className="absolute left-[324px] top-0 right-0 flex gap-4 items-center">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Globe className="size-8 text-brand-gold-main" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-lp-text text-[16px] font-semibold leading-[normal]">
                      International
                    </p>
                    <p className="text-lp-text text-[16px] font-semibold leading-[normal]">
                      Competitions
                    </p>
                  </div>
                </div>

                {/* Row 2 - Left: Stadium Tours & Museums */}
                <div className="absolute left-0 top-[64px] flex gap-4 items-center">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Building className="size-8 text-brand-gold-main" />
                  </div>
                  <p className="text-lp-text text-[16px] font-semibold leading-[normal]">
                    Stadium Tours & Museums
                  </p>
                </div>

                {/* Row 2 - Right: Matchday Experiences */}
                <div className="absolute left-[324px] top-[64px] right-0 flex gap-4 items-center">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Ticket className="size-8 text-brand-gold-main" />
                  </div>
                  <p className="text-lp-text text-[16px] font-semibold leading-[normal]">
                    Matchday Experiences
                  </p>
                </div>

                {/* Row 3 - Left: Cultural Football Travel */}
                <div className="absolute left-0 top-[136px] flex gap-4 items-center">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Plane className="size-8 text-brand-gold-main" />
                  </div>
                  <p className="text-lp-text text-[16px] font-semibold leading-[normal]">
                    Cultural Football Travel
                  </p>
                </div>
              </div>

              {/* Apply Now Button */}
              <Link
                href={Routes.applyNowWithProgram("football-tourism")}
                className="btn-primary w-fit"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden relative w-full px-custom py-12">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(5,9,8,0.92)] via-[rgba(5,9,8,0.98)] via-40% to-[#050908]" />

        <div className="relative flex flex-col gap-4 ">
          {/* Heading */}
          <div className="py-[16.6px]">
            <h2 className="font-semibold text-[28px] leading-normal uppercase">
              <span className="text-lp-text-heading">
                What our tours{" "}
                <span className="text-brand-gold-main">include</span>{" "}
              </span>
            </h2>
          </div>

          {/* Features List */}
          <div className="pb-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Shield className="size-8 text-brand-gold-main shrink-0" />
              <span className="text-[rgba(255,255,255,0.9)] text-[15px] font-semibold">
                Pro Club Trial Matches
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Globe className="size-8 text-brand-gold-main shrink-0" />
              <span className="text-[rgba(255,255,255,0.9)] text-[15px] font-semibold">
                International Competitions
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Building className="size-8 text-brand-gold-main shrink-0" />
              <span className="text-[rgba(255,255,255,0.9)] text-[15px] font-semibold">
                Stadium Tours & Museums
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Ticket className="size-8 text-brand-gold-main shrink-0" />
              <span className="text-[rgba(255,255,255,0.9)] text-[15px] font-semibold">
                Matchday Experiences
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Plane className="size-8 text-brand-gold-main shrink-0" />
              <span className="text-[rgba(255,255,255,0.9)] text-[15px] font-semibold">
                Cultural Football Travel
              </span>
            </div>
          </div>

          {/* Apply Now Button */}
          <div className="pb-5 pt-2">
            <Link
              href={Routes.applyNowWithProgram("football-tourism")}
              className="btn-primary"
            >
              Apply now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
