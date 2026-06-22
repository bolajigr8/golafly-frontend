"use client";

import Link from "next/link";
import { Routes } from "@/routes";

const sections = [
  {
    icon: "⚽",
    title: "Football Tourism",
    link: Routes.footballTourism,
    description:
      "We design and manage international football experiences, including:",
    items: [
      {
        label: "Professional club trials and showcases",
        href: Routes.trialShowCase,
      },
      { label: "Matchday travel packages", href: Routes.matchdayExperiences },
      { label: "Stadium and museum tours", href: Routes.iconicVenues },
      { label: "Elite training camps", href: Routes.footballTourism },
    ],
    footer:
      "We manage every detail, ensuring our clients enjoy safe, professional, and unforgettable football journeys.",
  },
  {
    icon: "🌍",
    title: "Player Management",
    link: Routes.playerManagement,
    description:
      "We represent and develop emerging football talent by providing:",
    items: [
      {
        label: "Talent identification and scouting",
        href: Routes.playerManagement,
      },
      { label: "Career pathway planning", href: Routes.playerManagement },
      { label: "Trial-to-contract support", href: Routes.trialShowCase },
      { label: "Professional representation", href: Routes.playerManagement },
    ],
    footer:
      "Our goal is to guide players from grassroots to global opportunities with integrity and transparency.",
  },
  {
    icon: "📈",
    title: "Sports Marketing",
    link: Routes.sportsMarketing,
    description: "We help brands connect with football audiences through:",
    items: [
      { label: "Club and kit sponsorships", href: Routes.brandSponsorship },
      { label: "Stadium advertising", href: Routes.stadiumAdvertising },
      { label: "Matchday activations", href: Routes.footballActivations },
      { label: "Digital partnerships", href: Routes.sportsMarketing },
    ],
    footer:
      "We create data-driven, high-impact campaigns that deliver visibility, engagement, and measurable returns.",
  },
];

export function WhatWeDo() {
  return (
    <section className="bg-lp-bg-alt py-[60px] lg:py-[80px]">
      <div className="container-custom px-custom">
        {/* Section Header */}
        <div className="text-center mb-[50px] lg:mb-[60px]">
          <h2 className="text-[32px] lg:text-[40px] font-bold uppercase tracking-[2px] mb-4">
            <span className="text-lp-text-heading">What </span>
            <span className="text-brand-gold-main">We Do</span>
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold-main mx-auto" />
        </div>

        {/* Three Vertical Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[30px] lg:gap-[40px]">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-lp-bg-card border border-lp-border rounded-[4px] p-[30px] lg:p-[40px] flex flex-col"
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[28px]">{section.icon}</span>
                <Link
                  href={section.link}
                  className="text-brand-gold-main text-[20px] lg:text-[22px] font-bold uppercase tracking-[1px] hover:underline"
                >
                  {section.title}
                </Link>
              </div>

              {/* Description */}
              <p className="text-lp-text-muted text-[14px] lg:text-[15px] leading-[24px] mb-5">
                {section.description}
              </p>

              {/* Bullet Items */}
              <ul className="flex flex-col gap-[10px] mb-6 flex-grow">
                {section.items.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.href}
                      className="flex items-start gap-[10px] group hover:opacity-80 transition-opacity"
                    >
                      <span className="text-brand-gold-main text-[11px] mt-[6px]">
                        ●
                      </span>
                      <span className="text-lp-text text-[14px] lg:text-[15px] leading-[22px] group-hover:text-brand-gold-main transition-colors">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Footer Text */}
              <p className="text-lp-text-muted text-[13px] lg:text-[14px] leading-[22px] italic border-t border-lp-border pt-5">
                {section.footer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
