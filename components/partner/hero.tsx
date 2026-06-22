import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PartnerHero() {
  return (
    <section className="dark-section relative min-h-[92vh] flex items-end pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-green-main via-lp-bg-deep to-lp-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(230,184,16,0.12),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,28,16,0.65),transparent_55%)]" />
      <div
        className="absolute inset-y-0 right-0 w-[62%] hidden lg:flex items-center justify-center bg-gradient-to-br from-brand-green-main/80 to-lp-bg-card/20"
        style={{ clipPath: "polygon(15% 0,100% 0,100% 100%,0 100%)" }}
      >
        <span className="text-brand-gold-main/20 text-[220px] font-bold leading-none">⚽</span>
      </div>

      <div className="container-custom px-custom relative z-10 w-full">
        <div className="max-w-[760px]">
          <p className="text-brand-gold-main text-[11px] tracking-[0.35em] uppercase mb-5">
            Golafly Global Scouting Camp
          </p>
          <h1 className="font-bold text-lp-text-heading text-[44px] md:text-[72px] leading-[0.95] uppercase">
            Football Opportunities
            <span className="block text-brand-gold-main">in Your City</span>
          </h1>
          <p className="text-lp-text-muted text-sm md:text-base uppercase tracking-[0.24em] mt-4 mb-8">
            Connecting Football Talent, Scouts, Academies & Opportunities Worldwide
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/partner/apply-now" className="btn-primary">
              Become a City Partner
            </Link>
            <Link href="#how-it-works" className="btn-outline">
              Learn More <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
