"use client";

import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";
import { Routes } from "@/routes";

const destinations = [
  {
    image: "/e1f07cddfcecebc46ae4145700c578431ad76da3.png",
    name: "SANTIAGO BERNABEU",
    flag: "🇪🇸",
    location: "Madrid, Spain",
    features: [
      "Real Madrid stadium & museum tour",
      "FC Barcelona history experience",
      "VIP Matchday Experience",
    ],
    cost: "€1,300 EUR",
  },
  {
    image: "/834a88c9fafe0af9283c7592641337198d763f68.png",
    name: "SAN SIRO EXPERIENCE",
    flag: "🇮🇹",
    location: "Milan, Italy",
    features: [
      "San Siro stadium & museum tour",
      "Club history walkthrough",
      "AC Milan & Inter Milan",
    ],
    cost: "€1,100 EUR",
  },
];

interface DestinationCardProps {
  destination: (typeof destinations)[0];
}

function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <div className="bg-lp-bg-alt border border-lp-border-strong rounded-[4px] overflow-hidden h-full">
      {/* Destination Image */}
      <div className="relative w-full h-[200px] lg:h-[240px] border-b-2 border-[#e6b810]">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Destination Content */}
      <div className="p-[24px]">
        {/* Header with Name and Flag */}
        <div className="flex items-center justify-between mb-[4px]">
          <div className="flex items-center gap-[10px]">
            <h3 className="text-lp-text-heading text-[18px] lg:text-[20px] font-bold uppercase tracking-[1px]">
              {destination.name}
            </h3>
            <span className="text-[18px]">{destination.flag}</span>
          </div>
          <button className="text-lp-text-heading opacity-80 hover:opacity-100">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 1L10.5 6L16 7L12 11L13 16L8 13.5L3 16L4 11L0 7L5.5 6L8 1Z"
                stroke="white"
                strokeWidth="1"
              />
            </svg>
          </button>
        </div>

        {/* Location */}
        <p className="text-brand-gold-main text-[13px] tracking-[1px] uppercase opacity-80 mb-[20px]">
          {destination.location}
        </p>

        {/* Features List */}
        <div className="space-y-[10px] lg:space-y-[12px] mb-[20px] lg:mb-[24px]">
          {destination.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-[10px]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="7" cy="7" r="6" stroke="#d8b05a" strokeWidth="1" />
              </svg>
              <p className="text-lp-text-muted text-[13px] lg:text-[14px] leading-[1.6]">
                {feature}
              </p>
            </div>
          ))}
        </div>

        {/* Footer with Cost and Button */}
        <div className="flex items-center justify-between pt-[20px] lg:pt-[21px] border-t border-lp-border-strong">
          <div className="flex items-center gap-[6px]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="7" cy="7" r="5" stroke="white" strokeWidth="1.5" />
            </svg>
            <span className="text-lp-text-heading text-[13px] lg:text-[14px] font-semibold">
              COST: {destination.cost}
            </span>
          </div>
          <Link href={Routes.applyNow} className="btn-primary">
            VIEW DETAILS &gt;
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Destinations() {
  return (
    <>
      {/* Top Football Destinations Section */}
      <div className="relative w-full py-16 bg-lp-bg-alt border-t border-lp-border-strong">
        <div className="container-custom px-custom">
          <div className="flex flex-col items-center text-center max-w-[900px] mx-auto">
            <h2 className="text-[24px] lg:text-[40px] font-bold text-brand-gold-main uppercase mb-4">
              TOP FOOTBALL DESTINATIONS
            </h2>
            <p className="text-lp-text-muted text-[15px] lg:text-[18px] leading-relaxed">
              Explore world-famous stadiums and experience the heart of European
              football travel.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Golafly Section */}
      <div className="relative w-full py-16 bg-lp-bg">
        <div className="container-custom px-custom">
          <div className="flex flex-col items-center text-center max-w-[900px] mx-auto">
            <h2 className="text-[24px] lg:text-[40px] font-bold text-brand-gold-main uppercase mb-4">
              WHY CHOOSE GOLAFLY?
            </h2>
            <p className="text-lp-text-muted text-[15px] lg:text-[18px] leading-relaxed">
              A proven track record backed by a deep understanding of football
              and international travel.
            </p>
          </div>
        </div>
      </div>

      {/* Destinations Cards Section */}
      <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
        <div className="container-custom px-custom">
          {/* Destinations Grid - Desktop */}
          <div className="hidden md:grid md:grid-cols-2 gap-[20px] lg:gap-[32px]">
            {destinations.map((destination, index) => (
              <DestinationCard key={index} destination={destination} />
            ))}
          </div>

          {/* Destinations Carousel - Mobile */}
          <div className="md:hidden">
            <CardCarousel>
              {destinations.map((destination, index) => (
                <div key={index} className="px-2">
                  <DestinationCard destination={destination} />
                </div>
              ))}
            </CardCarousel>
          </div>
        </div>
      </section>
    </>
  );
}
