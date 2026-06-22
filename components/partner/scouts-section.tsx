import React from "react";
import Link from "next/link";
import { Shield, Trophy, Users } from "lucide-react";

const scouts = [
  {
    label: "Independent Scouts",
    subtitle: "Professional Evaluators",
    icon: Trophy,
  },
  {
    label: "Academy Representatives",
    subtitle: "Development Pathway Specialists",
    icon: Users,
  },
  {
    label: "Club Networks",
    subtitle: "Official Club Connections",
    icon: Shield,
  },
];

const whoCanApply = [
  "Football Academies",
  "Event Organizers",
  "Coaches & Football Professionals",
  "Sports Entrepreneurs",
  "Agencies with Access to Players",
];

export function ScoutsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-brand-green-main py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,184,16,0.08),transparent_65%)]" />

      <div className="container-custom px-custom relative z-10">
        <div className="flex flex-col gap-14 items-center">
          <div className="text-center">
            <p className="text-brand-gold-main text-[11px] tracking-[0.35em] uppercase mb-3">
              Scouts & Exposure
            </p>
            <h2 className="font-bold text-white text-[34px] lg:text-[52px] uppercase">
              Real Visibility, Not Empty Promises
            </h2>
            <p className="font-medium italic text-brand-gold-main text-sm mt-2">
              Minimum of 3 professional scouts at every camp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {scouts.map((scout, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] border border-brand-gold-main/15 bg-gradient-to-br from-brand-green-main/70 to-lp-bg-card/15 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <scout.icon className="size-20 text-brand-gold-main/15" />
                </div>
                <div className="absolute bottom-0 w-full p-6">
                  <div className="w-8 h-[2px] bg-brand-gold-main mb-3" />
                  <p className="font-semibold text-white text-[18px] uppercase tracking-[0.12em]">
                    {scout.label}
                  </p>
                  <p className="text-brand-gold-main text-[11px] tracking-[0.18em] uppercase mt-1">
                    {scout.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Who Can Apply */}
          <div className="w-full border-t border-white/10 pt-14">
            <div className="text-center mb-8">
              <p className="text-brand-gold-main text-[11px] tracking-[0.35em] uppercase mb-3">
                Who Can Apply
              </p>
              <h3 className="font-bold text-white text-[28px] lg:text-[40px] uppercase">
                We Are Looking For
              </h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {whoCanApply.map((item) => (
                <span
                  key={item}
                  className="border border-brand-gold-main/30 bg-lp-bg-card/10 text-white text-[13px] uppercase tracking-[0.1em] px-5 py-2.5 font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="flex flex-col items-center gap-4 w-full border-t border-white/10 pt-14 text-center">
            <h2 className="font-bold text-white text-[30px] lg:text-[56px] uppercase leading-[1]">
              Ready to Bring Golafly to Your City?
            </h2>
            <p className="text-brand-gold-main italic text-base">
              Apply now to become an official Golafly partner and start
              organizing your first Golafly Global Scouting Camp
            </p>
            <Link href="/partner/apply-now" className="btn-primary mt-2">
              Become a City Partner
            </Link>
            <p className="text-lp-text-muted text-xs mt-2">
              Contact us: contact@golafly.com
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
