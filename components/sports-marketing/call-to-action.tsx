"use client";

import Image from "next/image";
import Link from "next/link";
import { Routes } from "@/routes";

export default function CallToAction() {
  return (
    <section className="dark-section relative w-full bg-lp-bg">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full min-h-[636px]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 ">
          <Image
            src="/e2e973601508de620e57d2dab37ef1a1c646d34b.png"
            alt="Stadium Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#12100e] via-[rgba(18,16,14,0.8)] to-[#12100e]" />

        {/* Content */}
        <div className="relative z-20 container-custom px-custom py-[120px]">
          <div className="max-w-[800px]">
            {/* First Heading */}
            <div className="mb-[23px]">
              <h2 className="text-lp-text-heading text-[40px] font-semibold tracking-[1px] uppercase leading-normal">
                WHY MARKET THROUGH{" "}
                <span className="text-brand-gold-main">FOOTBALL</span>
              </h2>
            </div>

            {/* First Description */}
            <div className="max-w-[600px] mb-[24px]">
              <p className="text-lp-text-muted text-[18px] font-normal leading-[28.8px]">
                Unlock the power of football to engage millions. Work with a
                trusted partner in maximizing sports marketing returns.
              </p>
            </div>

            {/* Second Heading */}
            <div className="mb-[19px] pt-[37px]">
              <h2 className="text-lp-text-heading text-[32px] font-semibold tracking-[1px] uppercase leading-normal">
                LET US <span className="text-brand-gold-main">ELEVATE</span>{" "}
                YOUR BRAND
              </h2>
            </div>

            {/* Second Description */}
            <div className="max-w-[600px] mb-[41px]">
              <p className="text-lp-text-muted text-[18px] font-normal leading-[28.8px]">
                Unlock the power of football to engage millions, work with a
                focused partner in maximizing sports marketing returns.
              </p>
            </div>

            {/* Button */}
            <Link
              href={Routes.applyNowWithProgram("sports-marketing")}
              className="btn-primary"
            >
              TALK TO OUR TEAM
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden relative w-full px-custom py-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-30">
          <Image
            src="/e2e973601508de620e57d2dab37ef1a1c646d34b.png"
            alt="Stadium Background"
            fill
            className="object-cover"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#12100e] via-[rgba(18,16,14,0.8)] to-[#12100e]" />

        <div className="relative z-20 flex flex-col gap-4 ">
          {/* First Heading */}
          <div className="py-[10px]">
            <h2 className="text-lp-text-heading text-[28px] font-extrabold tracking-[1px] uppercase leading-normal">
              WHY MARKET THROUGH{" "}
              <span
                className="bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(163.512deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                  WebkitTextFillColor: "transparent",
                }}
              >
                FOOTBALL
              </span>
            </h2>
          </div>

          {/* First Description */}
          <div className="pb-4">
            <p className="text-lp-text-muted text-[15px] font-normal leading-[22.1px]">
              Unlock the power of football to engage millions. Work with a
              trusted partner in maximizing sports marketing returns.
            </p>
          </div>

          {/* Second Heading */}
          <div className="pt-4 pb-2">
            <h2 className="text-lp-text-heading text-[24px] font-extrabold tracking-[1px] uppercase leading-normal">
              LET US{" "}
              <span
                className="bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(163.506deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ELEVATE
              </span>{" "}
              YOUR BRAND
            </h2>
          </div>

          {/* Second Description */}
          <div className="pb-6">
            <p className="text-lp-text-muted text-[15px] font-normal leading-[22.1px]">
              Unlock the power of football to engage millions, work with a
              focused partner in maximizing sports marketing returns.
            </p>
          </div>

          {/* Button */}
          <Link
            href={Routes.applyNowWithProgram("sports-marketing")}
            className="btn-primary"
          >
            Talk To Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
