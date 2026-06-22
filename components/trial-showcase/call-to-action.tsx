"use client";

import Link from "next/link";
import Image from "next/image";
import { Routes } from "@/routes";

export default function CallToAction() {
  return (
    <section className="dark-section relative w-full bg-lp-bg">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full min-h-[636px]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 ">
          <Image
            src="/d37317e81bd11de7541eab67d480893dcd8741e8.png"
            alt="Stadium background"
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
                YOUR CHANCE TO{" "}
                <span
                  className="bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(162.886deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  BE SEEN
                </span>
              </h2>
            </div>

            {/* First Description */}
            <div className="max-w-[600px] mb-[24px]">
              <p className="text-lp-text-muted text-[18px] font-normal leading-[28.8px]">
                Talent is everywhere, opportunity is not. We provide the stage
                for you to showcase your ability to the people who matter.
              </p>
            </div>

            {/* Second Heading */}
            <div className="mb-[19px] pt-[37px]">
              <h2 className="text-lp-text-heading text-[32px] font-semibold tracking-[1px] uppercase leading-normal">
                DON&apos;T LET YOUR{" "}
                <span
                  className="bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(169.118deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  TALENT
                </span>{" "}
                GO UNNOTICED
              </h2>
            </div>

            {/* Second Description */}
            <div className="max-w-[600px] mb-[41px]">
              <p className="text-lp-text-muted text-[18px] font-normal leading-[28.8px]">
                Slots for our Summer 2025 Showcase are filling up fast. Register
                today to guarantee your assessment.
              </p>
            </div>

            {/* Button */}
            <Link href={Routes.applyNow} className="btn-primary">
              APPLY FOR TRIALS
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="lg:hidden relative w-full px-4 py-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-30">
          <Image
            src="/d37317e81bd11de7541eab67d480893dcd8741e8.png"
            alt="Stadium background"
            fill
            className="object-cover"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#12100e] via-[rgba(18,16,14,0.8)] to-[#12100e]" />

        <div className="relative z-20 flex flex-col gap-4 max-w-[335px] mx-auto">
          {/* First Heading */}
          <div className="py-[10px]">
            <h2 className="text-lp-text-heading text-[28px] font-extrabold tracking-[1px] uppercase leading-normal">
              YOUR CHANCE TO{" "}
              <span
                className="bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(162.886deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                  WebkitTextFillColor: "transparent",
                }}
              >
                BE SEEN
              </span>
            </h2>
          </div>

          {/* First Description */}
          <div className="pb-4">
            <p className="text-lp-text-muted text-[15px] font-normal leading-[22.1px]">
              Talent is everywhere, opportunity is not. We provide the stage for
              you to showcase your ability to the people who matter.
            </p>
          </div>

          {/* Second Heading */}
          <div className="pt-4 pb-2">
            <h2 className="text-lp-text-heading text-[24px] font-extrabold tracking-[1px] uppercase leading-normal">
              DON&apos;T LET YOUR{" "}
              <span
                className="bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(169.118deg, rgb(222, 176, 88) 0%, rgb(251, 216, 137) 50%, rgb(207, 160, 70) 100%)",
                  WebkitTextFillColor: "transparent",
                }}
              >
                TALENT
              </span>{" "}
              GO UNNOTICED
            </h2>
          </div>

          {/* Second Description */}
          <div className="pb-6">
            <p className="text-lp-text-muted text-[15px] font-normal leading-[22.1px]">
              Slots for our Summer 2025 Showcase are filling up fast. Register
              today to guarantee your assessment.
            </p>
          </div>

          {/* Button */}
          <Link href={Routes.applyNow} className="btn-primary">
            Apply For Trials
          </Link>
        </div>
      </div>
    </section>
  );
}
