import React from "react";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Globe,
  Mail,
  DollarSign,
  Award,
  TrendingUp,
} from "lucide-react";

const partnerBenefits = [
  {
    icon: DollarSign,
    title: "Revenue-Sharing Model",
    description:
      "No salary, no upfront investment required. Earn a significant share of event revenue for every player that joins your camp.",
  },
  {
    icon: Mail,
    title: "Official Golafly Email",
    description:
      "Receive your own Golafly domain email (e.g. city@golafly.com) for trusted, professional communication.",
  },
  {
    icon: Award,
    title: "Official City Partner Status",
    description:
      "Get official recognition as a Golafly City Partner — you are the face of Golafly in your city.",
  },
  {
    icon: Globe,
    title: "Global Network Access",
    description:
      "Access Golafly's international network of players, scouts, and a proven event structure you can reuse.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Additional Income Streams",
    description:
      "Unlock extra income through local sponsorships, add-ons like videos, reports, and accommodation support.",
  },
  {
    icon: TrendingUp,
    title: "Grow With a Scaling Platform",
    description:
      "Build a strong reputation in your local football scene and grow with a fast-scaling global sports platform.",
  },
];

export function WhyPartnerSection() {
  return (
    <section className="relative w-full overflow-hidden bg-lp-bg py-20 lg:py-24 border-t border-lp-border">
      <div className="container-custom px-custom">
        <div className="flex flex-col gap-12 items-center">
          <div className="text-center">
            <p className="text-brand-gold-main text-[11px] tracking-[0.35em] uppercase mb-3">
              Why Join Golafly
            </p>
            <h2 className="font-bold text-lp-text-heading text-[34px] lg:text-[52px] uppercase">
              Why Partner with Us?
            </h2>
            <p className="text-brand-gold-main italic text-sm mt-2">
              The more players you help bring and manage successfully, the more
              you earn
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {partnerBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-lp-bg-card border border-lp-border flex flex-col gap-4 items-start p-6 transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="bg-lp-bg-card-alt border border-lp-border flex items-center justify-center size-12 shrink-0">
                    <benefit.icon className="size-5 text-brand-gold-main" />
                  </div>
                  <h3 className="font-semibold text-lp-text-heading text-lg uppercase tracking-wide">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-lp-text-muted text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <Link href="/partner/apply-now" className="btn-primary">
            Become a City Partner
          </Link>
        </div>
      </div>
    </section>
  );
}
