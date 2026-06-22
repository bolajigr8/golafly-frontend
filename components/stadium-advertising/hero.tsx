"use client";

import { Tv } from "lucide-react";

export default function Hero() {
  return (
    <section className="dark-section relative w-full flex flex-col">
      <div className="relative w-full h-[500px] flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 bg-lp-bg-deep" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.3)] to-[#12100e]" />

        {/* Content */}
        <div className="relative container-custom px-custom w-full z-10">
          <div className="flex flex-col items-center text-center max-w-[900px] mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-[8px] bg-[rgba(0,0,0,0.6)] border border-brand-gold-main rounded-[12px] px-[15px] py-[7px] mb-4">
              <Tv className="w-[16px] h-[16px] text-brand-gold-main" />
              <span className="text-lp-text text-[12px] tracking-[1px] uppercase">
                Stadium Advertising
              </span>
            </div>

            {/* Title */}
            <h1 className="text-[32px] lg:text-[56px] font-bold leading-tight uppercase mb-4">
              <span className="text-lp-text-heading">STADIUM </span>
              <span className="text-brand-gold-main">ADVERTISING</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lp-text text-[16px] lg:text-[20px] leading-relaxed max-w-[800px]">
              Amplify Your Brand Inside Football Arenas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
