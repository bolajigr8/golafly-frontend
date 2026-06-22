"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="dark-section relative w-full flex flex-col">
      {/* Hero Section */}
      <div className="relative w-full min-h-[500px] flex items-center justify-center py-[40px] lg:py-[60px]">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-lp-bg-deep" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.85)] via-[rgba(0,0,0,0.85)] to-[rgba(0,0,0,0.9)] opacity-95" />

        {/* Content */}
        <div className="relative container-custom px-custom w-full z-10">
          <div className="flex flex-col items-center text-center gap-[24px]">
            {/* Golafly Logo */}
            <div className="flex items-center justify-center">
              <div className="bg-lp-bg-alt rounded-full w-[100px] h-[100px] lg:w-[120px] lg:h-[120px] flex items-center justify-center overflow-hidden p-[8px]">
                <Image
                  src="/eb1803a0d1eb506d8ad14763072cb9af738229a5.png"
                  alt="Golafly"
                  width={104}
                  height={104}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Title & Description */}
            <div className="flex flex-col items-center w-full max-w-[900px] mx-auto">
              {/* Main Title */}
              <h1 className="text-[32px] lg:text-[56px] font-bold leading-tight uppercase mb-6">
                <span className="text-lp-text-heading">BRAND </span>
                <span className="text-brand-gold-main">SPONSORSHIP</span>
              </h1>

              {/* Subtitle */}
              <p className="text-brand-gold-main text-[16px] lg:text-lg font-semibold uppercase mb-4">
                Elevate Your Brand Through Football Sponsorship
              </p>

              {/* Description */}
              <p className="text-lp-text text-[16px] lg:text-[20px] leading-relaxed max-w-[800px]">
                At Golafly, we help brands connect with millions of football
                fans through carefully structured sponsorship partnerships. Our
                approach combines market research, club relationships, and
                creative activation to ensure every sponsorship delivers
                measurable value.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
