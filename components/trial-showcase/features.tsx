"use client";

import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";

const featuresData = [
  {
    id: 1,
    title: "UPCOMING TRIALS",
    description:
      "Secure your place at our next showcase events in Spain, Portugal, and the UK. Spaces are strictly limited to ensure maximum exposure for every player.",
    image: "/4a4c658a8f03ef3ce5afe3fab6d338b1fc28e83e.png",
    buttonText: "VIEW DATES",
    link: "#",
    tags: [
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 1L2 3V6C2 8 3.5 10 6 11C8.5 10 10 8 10 6V3L6 1Z"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        ),
        text: "Madrid",
      },
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 1L2 3V6C2 8 3.5 10 6 11C8.5 10 10 8 10 6V3L6 1Z"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        ),
        text: "London",
      },
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle
              cx="6"
              cy="6"
              r="4"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
            <path d="M6 2V6L8 8" stroke="white" strokeWidth="1" />
          </svg>
        ),
        text: "June 2025",
      },
    ],
  },
  {
    id: 2,
    title: "SCOUTING NETWORK",
    description:
      "We invite official scouts from over 50 professional clubs. Our trials are the most direct route to getting signed, with guaranteed scout attendance at every event.",
    image: "/45b4c7514c699257e75a0b4fbfd6a967133616ef.png",
    buttonText: "SEE ATTENDING CLUBS",
    link: "#",
    tags: [
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 2L8 6H4L6 2Z M6 10L4 6H8L6 10Z"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        ),
        text: "50+ Scouts",
      },
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M4 6L5.5 7.5L8 5"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="6"
              cy="6"
              r="4"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        ),
        text: "Verified",
      },
    ],
  },
  {
    id: 3,
    title: "SUCCESS STORIES",
    description:
      "Over 200 players have signed professional contracts following our showcase events. Read their stories and see how Golafly changed their careers.",
    image: "/47e3189805fa80d706cfb744da64bf6cc4827baa.png",
    buttonText: "READ STORIES",
    link: "#",
    tags: [
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M3 6L5 8L9 4"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
        text: "Pro Contracts",
      },
      {
        icon: (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 8L5 6L8 7L10 4"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
        text: "Careers Launched",
      },
    ],
  },
];

interface FeatureCardProps {
  feature: (typeof featuresData)[0];
}

function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="relative w-full h-[655px] group">
      {/* Image */}
      <div className="absolute left-0 right-0 top-[20px] pb-[26px]">
        <div className="relative w-full h-[331px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] transition-shadow">
          <Image
            src={feature.image}
            alt={feature.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Title */}
      <div className="absolute left-0 right-0 top-[377px] pb-[13px]">
        <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[0.5px] uppercase leading-normal text-center">
          {feature.title}
        </h3>
      </div>

      {/* Description */}
      <div className="absolute left-0 right-0 top-[406px] px-[20px] pb-[20px]">
        <p className="text-lp-text-muted text-[14px] font-normal leading-[22.4px] text-center">
          {feature.description}
        </p>
      </div>

      {/* Button */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[510px]">
        <Link href={feature.link} className="btn-primary">
          {feature.buttonText}
        </Link>
      </div>

      {/* Info Tags */}
      <div className="absolute left-0 right-0 top-[579px] px-[24px]">
        <div className="border-t border-lp-border-strong pt-[20px]">
          <div className="flex gap-[20px] justify-center opacity-80">
            {feature.tags.map((tag, index) => (
              <div key={index} className="flex gap-[6px] items-center">
                {tag.icon}
                <span className="text-lp-text-heading text-[12px] font-semibold uppercase">
                  {tag.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="relative w-full bg-lp-bg transition-colors duration-300 px-custom py-20">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, var(--carousel-grad-start) 0%, var(--carousel-grad-mid) 50%, var(--carousel-grad-end) 100%)",
        }}
      />

      {/* Desktop View - 3 Cards Side by Side with Dividers */}
      <div className="hidden lg:flex items-start justify-center w-full container-custom relative">
        <div className="flex-1 min-w-0">
          <FeatureCard feature={featuresData[0]} />
        </div>

        {/* Vertical Divider 1 */}
        <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />

        <div className="flex-1 min-w-0">
          <FeatureCard feature={featuresData[1]} />
        </div>

        {/* Vertical Divider 2 */}
        <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />

        <div className="flex-1 min-w-0">
          <FeatureCard feature={featuresData[2]} />
        </div>
      </div>

      {/* Mobile/Tablet View - Carousel */}
      <div className="lg:hidden container-custom relative">
        <CardCarousel>
          {featuresData.map((feature) => (
            <div key={feature.id} className="px-2">
              <FeatureCard feature={feature} />
            </div>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
