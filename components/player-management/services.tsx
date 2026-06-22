"use client";

import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";

import { Routes } from "@/routes";

const servicesData = [
  {
    id: 1,
    title: "TALENT IDENTIFICATION",
    description:
      "We scout and identify promising football talent through showcase events, trials, and our global football network. Golafly seeks serious and dedicated players ready for professional pathways.",
    image: "/aef5841eac9f293d60fe7595003b1d86d78ec3e8.png",
    link: Routes.applyNowWithProgram("player-management"),
  },
  {
    id: 2,
    title: "CAREER PATHWAY",
    title2: "DEVELOPMENT",
    description:
      "We support emerging players with structured career planning, professional guidance and access to the resources they need to advance. Golafly ensures players ready for every step of the journey.",
    image: "/08fa64cfe2eae759c950e36ebdbb50c9ed80c7da.png",
    link: Routes.applyNowWithProgram("player-management"),
  },
  {
    id: 3,
    title: "TRIAL-TO-CONTRACT",
    title2: "PIPELINE",
    description:
      "Managing the progression from successful trial to professional contract. We facilitate and negotiate transfers, ensuring every deal is in the best interest of our players careers.",
    image: "/f461bc19e4c0bffd9449e04628ecb4aa88815648.png",
    link: Routes.applyNowWithProgram("player-management"),
  },
];

interface ServiceCardProps {
  service: (typeof servicesData)[0];
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="relative w-full h-[655px] flex flex-col">
      {/* Image - Clickable */}
      <Link href={service.link} className="h-[351px] pt-[20px] block group">
        <div className="relative w-full h-[331px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] cursor-pointer transition-shadow">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Title - Clickable */}
      <div className="h-[59px] flex items-center justify-center px-[20px] mt-4">
        <Link
          href={service.link}
          className="hover:text-brand-gold-light transition-colors"
        >
          <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[0.5px] uppercase leading-normal text-center">
            {service.title}
            {service.title2 && (
              <>
                <br />
                {service.title2}
              </>
            )}
          </h3>
        </Link>
      </div>

      {/* Description */}
      <div className="flex-1 px-[20px] flex items-start">
        <p className="text-lp-text-muted text-[14px] leading-[22.4px] text-center">
          {service.description}
        </p>
      </div>

      {/* Button */}
      <div className="h-[45px] flex items-center justify-center pb-0">
        <Link href={service.link} className="btn-primary">
          Connect With Us
        </Link>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="programs"
      className="relative w-full bg-lp-bg transition-colors duration-300 px-custom py-20"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, var(--carousel-grad-start) 0%, var(--carousel-grad-mid) 50%, var(--carousel-grad-end) 100%)",
        }}
      />

      {/* Section Title */}
      <div className="relative text-center mb-12">
        <h2 className="text-brand-gold-main text-[32px] lg:text-[40px] font-bold tracking-[2px] uppercase">
          Player Management Program
        </h2>
        <div className="w-16 h-[2px] bg-brand-gold-main mx-auto mt-4" />
      </div>

      {/* Desktop: 3 cards side by side with dividers */}
      <div className="hidden lg:flex items-start justify-center w-full container-custom relative">
        <div className="w-[418.66px]">
          <ServiceCard service={servicesData[0]} />
        </div>

        {/* Vertical Divider 1 */}
        <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4" />

        <div className="w-[418.66px]">
          <ServiceCard service={servicesData[1]} />
        </div>

        {/* Vertical Divider 2 */}
        <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4" />

        <div className="w-[418.66px]">
          <ServiceCard service={servicesData[2]} />
        </div>
      </div>

      {/* Mobile: CardCarousel */}
      <div className="lg:hidden container-custom relative">
        <CardCarousel>
          {servicesData.map((service) => (
            <div key={service.id} className="px-2">
              <ServiceCard service={service} />
            </div>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
