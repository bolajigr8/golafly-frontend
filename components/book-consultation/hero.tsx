"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Video } from "lucide-react";

const BENEFITS = [
  "Personalized Experiences",
  "Matchday Packages",
  "Football Stadium Tours",
];

export function ConsultationLanding() {
  return (
    <section className="w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="container-custom px-custom flex flex-col gap-[32px]">
        {/* Top Card — Advisor + CTA */}
        <div className="bg-lp-bg-card border border-lp-border p-5 lg:p-[33px] shadow-md relative overflow-hidden rounded-[2px]">
          <div className="relative grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-[40px]">
            {/* Advisor Image */}
            <div className="aspect-square rounded-[2px] shadow-lg relative overflow-hidden">
              <Image
                src="/book a video.png"
                alt="Golafly Travel Advisor"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Right Content */}
            <div className="flex flex-col gap-[16px] justify-center">
              <h1 className="text-lp-text-heading text-[24px] lg:text-[28px] font-medium tracking-[0.5px]">
                Free Personal Consultation
              </h1>

              <p className="text-lp-text-muted text-[15px] leading-[24px]">
                Talk to a Golafly travel advisor via video call to discuss your
                perfect football trip. Get expert advice and tailored
                recommendations based on your preferences and budget.
              </p>

              {/* Benefits */}
              <div className="flex flex-col gap-[12px] pb-[12px]">
                {BENEFITS.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-[12px]">
                    <Check className="size-[18px] text-brand-gold-main shrink-0" />
                    <span className="text-lp-text text-[15px]">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Link
                href="https://calendly.com/golafly-ltd/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full lg:w-auto text-center text-[16px]"
              >
                Book a Video Call
              </Link>
            </div>
          </div>

          {/* Bottom tagline */}
          <div className="flex items-center justify-center gap-[6px] pt-[32px]">
            <p className="text-lp-text-subtle text-[14px] text-center">
              Schedule Video Call with a Travel Advisor to Plan Your Trip
            </p>
            <ChevronRight className="size-[16px] text-lp-text-subtle" />
          </div>
        </div>

        {/* Bottom Section — Stadium Image + Have Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-[32px]">
          {/* Left: Stadium Image */}
          <div className="flex flex-col gap-[16px]">
            <div className="relative aspect-[617/353] w-full rounded-[2px] border border-lp-border overflow-hidden">
              <Image
                src="/golafly/cdf517caa30f109f1930d800bf1d593d1196a806.png"
                alt="Football stadium crowd"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-lp-text-subtle text-[14px] pl-[4px]">
              Schedule Video Call with a Travel Advisor to Plan Your Trip
            </p>
          </div>

          {/* Right: Have Questions Card */}
          <div className="bg-lp-bg-card border border-lp-border rounded-[2px] p-[33px] relative overflow-hidden">
            <div className="flex flex-col gap-[20px]">
              <h2 className="text-lp-text-heading text-[24px] font-medium tracking-[0.5px]">
                Have Questions?
              </h2>

              <p className="text-lp-text-muted text-[15px] leading-[24px]">
                We&apos;re here to help! Book a free video call to speak with a
                Golafly travel expert about your football adventure.
              </p>

              <Link
                href="https://calendly.com/golafly-ltd/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full lg:w-auto text-center text-[16px] gap-[8px]"
              >
                <Video className="size-[18px]" />
                Book Video Call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
