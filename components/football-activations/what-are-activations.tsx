"use client";

export default function WhatAreActivations() {
  return (
    <section className="dark-section relative w-full bg-[rgba(0,0,0,0.85)] border-t border-b border-[rgba(255,255,255,0.05)] py-[60px] lg:py-[75px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        <div className="flex flex-col items-center text-center gap-[16px]">
          {/* Heading */}
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase">
            What Are Football Activations?
          </h2>

          {/* Description */}
          <div className="max-w-[780px]">
            <p className="text-lp-text-subtle text-[14px] lg:text-[16px] leading-[1.6] text-center">
              <span className="text-brand-gold-main font-semibold">
                Football activation
              </span>{" "}
              is about connecting with fans beyond logos and static signage. It
              means crafting immersive matchday experiences that place your
              brand at the heart of the stadium atmosphere, transforming
              passionate supporters into loyal brand advocates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
