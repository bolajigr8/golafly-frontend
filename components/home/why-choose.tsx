"use client";

import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { Routes } from "@/routes";

export default function WhyChoose() {
  return (
    <section className="dark-section relative w-full bg-[#1a201c]">
      {/* Desktop Version */}
      <div className="hidden lg:block relative w-full h-[495px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/8c0a02efa954dd173dc0d213fa77a1dcfdd1a759.png"
            alt=""
            fill
            className="object-cover"
            // style={{ objectPosition: "50% -18.57%" }}
          />
        </div>

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.7) 40%, rgba(0, 0, 0, 0.2) 100%), linear-gradient(rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.9) 100%)",
          }}
        />

        {/* Main Content */}
        <div className="relative px-custom  h-full">
          <div className="container-custom  pt-[91.5px] pb-[91.5px] flex items-center justify-between">
            {/* Left: Text & CTA */}
            <div className="w-[480px] max-w-[550px]  relative space-y-4">
              {/* Heading */}
              <div className="">
                <h2 className="text-[38px] font-bold uppercase tracking-[0.5px] leading-normal">
                  <span className="text-lp-text-heading">
                    <span className="text-[#d4a94a]">Why</span> Choose{" "}
                  </span>
                  <span className="text-[#d4a94a]">Golafly?</span>
                </h2>
              </div>

              {/* Subtitle */}
              <div className="">
                <p className="text-lp-text text-[18px] leading-normal">
                  Your gateway to international football success.
                </p>
              </div>

              {/* Description */}
              <div className=" max-w-[480px]">
                <p className="text-lp-text-muted text-[15px] leading-[24px]">
                  Create your pathway to the pros through our unparalleled
                  network,
                  <br />
                  expertise, and experiences in global football.
                </p>
              </div>

              {/* Button */}
              <Link href={Routes.applyNow} className="btn-primary w-fit">
                Apply Now
              </Link>
            </div>

            {/* Right: Benefits Card */}
            <div className="flex-1 max-w-112.5 ">
              <div className="w-full flex justify-end">
                <div
                  className="backdrop-blur-sm border  w-full border-white/5 rounded-lg p-[25px] flex items-center justify-between"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(20, 20, 20, 0.9) 0%, rgba(40, 40, 40, 0.8) 100%)",
                  }}
                >
                  {/* Left: Checkmarks */}
                  <div className="flex flex-col gap-[12px]">
                    <div className="flex items-center gap-[10px]">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M13.3333 4L6 11.3333L2.66667 8"
                          stroke="#4ade80"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-lp-text text-[14px] font-semibold">
                        Spanish Football Academies
                      </span>
                    </div>
                    <div className="flex items-center gap-[10px]">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M13.3333 4L6 11.3333L2.66667 8"
                          stroke="#4ade80"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-lp-text text-[14px] font-semibold">
                        Premier Academy Facilities
                      </span>
                    </div>
                    <div className="flex items-center gap-[10px]">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M13.3333 4L6 11.3333L2.66667 8"
                          stroke="#4ade80"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-lp-text text-[14px] font-semibold">
                        Career Advancement
                      </span>
                    </div>
                  </div>

                  {/* Right: Icons with vertical border */}
                  <div className="pl-[20px]">
                    <div className="border-l border-white/10 pl-[21px] flex flex-col gap-[12px] items-center">
                      {/* Shield Icon */}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M12 2L5 5V11C5 15.89 8.38 20.39 12 22C15.62 20.39 19 15.89 19 11V5L12 2Z"
                          fill="#888"
                        />
                      </svg>

                      {/* Target Icon */}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="8"
                          stroke="#888"
                          strokeWidth="2"
                          fill="none"
                        />
                        <circle cx="12" cy="12" r="4" fill="#888" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Logo Strip */}
          <div className="absolute bottom-0 left-0 right-0 px-custom">
            <div className="container-custom  py-[20px]  opacity-60 border-t border-lp-border">
              <Marquee autoFill speed={50} gradient={false} pauseOnHover={true}>
                <div className="flex items-center gap-[80px] mr-[80px]">
                  <Image
                    src="/partners/heineken.svg"
                    alt="Heineken"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/fifa.svg"
                    alt="FIFA"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/nike.svg"
                    alt="Nike"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/laliga.svg"
                    alt="LaLiga"
                    width={100}
                    height={50}
                    className="h-[50px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/fcb.svg"
                    alt="FCB"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/inte-minland.svg"
                    alt="Inter Milan"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                  <Image
                    src="/partners/stars.svg"
                    alt="Stars"
                    width={80}
                    height={40}
                    className="h-[40px] w-auto grayscale"
                  />
                </div>
              </Marquee>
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
            <h2 className="font-extrabold text-[28px] leading-normal uppercase">
              <span className="text-lp-text-heading">Why choose </span>
              <span className="text-brand-gold-main">Golafly?</span>
            </h2>
          </div>

          {/* Description */}
          <div className="py-[13px]">
            <p className="text-[rgba(255,255,255,0.9)] text-[15px] leading-[22.1px]">
              Your gateway to international football success. Create your
              pathway to the pros through our unparalleled network, expertise,
              and experiences in global football.
            </p>
          </div>

          {/* Apply Now Button */}
          <div className="pb-5 pt-2">
            <Link href={Routes.applyNow} className="btn-primary">
              Apply now
            </Link>
          </div>

          {/* Checkmark List */}
          <div className="pb-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.3333 4L6 11.3333L2.66667 8"
                  stroke="#4ade80"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[rgba(255,255,255,0.9)] text-[13px]">
                Spanish Football Academies
              </span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.3333 4L6 11.3333L2.66667 8"
                  stroke="#4ade80"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[rgba(255,255,255,0.9)] text-[13px]">
                Premier Academy Facilities
              </span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.3333 4L6 11.3333L2.66667 8"
                  stroke="#4ade80"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[rgba(255,255,255,0.9)] text-[13px]">
                Career Advancement
              </span>
            </div>
          </div>

          {/* Lisbon High-Performance Center Card */}
          <div className="bg-[rgba(0,0,0,0.85)] border border-[rgba(214,184,106,0.55)] rounded-md p-[15px] pb-[13px] flex flex-col gap-2">
            <h3 className="text-brand-gold-main text-[13px] font-bold uppercase">
              Lisbon high-performance center
            </h3>
            <div className="flex flex-col gap-1">
              <p className="text-[rgba(255,255,255,0.9)] text-[12px]">
                • Year-round residential programs
              </p>
              <p className="text-[rgba(255,255,255,0.9)] text-[12px]">
                • UEFA-licensed coaching staff
              </p>
              <p className="text-[rgba(255,255,255,0.9)] text-[12px]">
                • Integrated education & language support
              </p>
            </div>
          </div>

          {/* Marquee for Partners */}
          <div className="pt-5 border-t border-[rgba(255,255,255,0.18)]">
            <Marquee autoFill speed={40} gradient={false} pauseOnHover={true}>
              <div className="flex items-center gap-10 mr-10 opacity-60">
                <Image
                  src="/partners/heineken.svg"
                  alt="Heineken"
                  width={80}
                  height={40}
                  className="h-[40px] w-auto grayscale"
                />
                <Image
                  src="/partners/fifa.svg"
                  alt="FIFA"
                  width={80}
                  height={40}
                  className="h-[40px] w-auto grayscale"
                />
                <Image
                  src="/partners/nike.svg"
                  alt="Nike"
                  width={80}
                  height={40}
                  className="h-[40px] w-auto grayscale"
                />
                <Image
                  src="/partners/laliga.svg"
                  alt="LaLiga"
                  width={100}
                  height={50}
                  className="h-[50px] w-auto grayscale"
                />
                <Image
                  src="/partners/fcb.svg"
                  alt="FCB"
                  width={80}
                  height={40}
                  className="h-[40px] w-auto grayscale"
                />
                <Image
                  src="/partners/inte-minland.svg"
                  alt="Inter Milan"
                  width={80}
                  height={40}
                  className="h-[40px] w-auto grayscale"
                />
                <Image
                  src="/partners/stars.svg"
                  alt="Stars"
                  width={80}
                  height={40}
                  className="h-[40px] w-auto grayscale"
                />
              </div>
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
