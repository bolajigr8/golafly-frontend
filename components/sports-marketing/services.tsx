"use client";

import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";
import { Routes } from "@/routes";
import Marquee from "react-fast-marquee";

const servicesData = [
  {
    id: 1,
    title: "BRAND SPONSORSHIP",
    description:
      "Showcase your brand on top-tier football jerseys, training gear and event assets. Build visibility and credibility within the world's largest sport.",
    image: "/golafly/SM1.png",
    link: Routes.brandSponsorship,
    partners: ["NIKE", "Heineken", "Emirates"],
  },
  {
    id: 2,
    title: "STADIUM ADVERTISING",
    description:
      "Maximize your brand exposure through stadium signage, LED boards, pitch-side banners, and digital displays in top-level club stadiums.",
    image: "/golafly/SM2.png",
    link: Routes.stadiumAdvertising,
    partners: ["ETIHAD", "Emirates", "LaLiga"],
  },
  {
    id: 3,
    title: "FOOTBALL ACTIVATIONS",
    description:
      "Engage with fans directly through experiential marketing campaigns at matches, tournaments, and fan zones. Create memorable brand interactions.",
    image: "/golafly/SM3.png",
    link: Routes.footballActivations,
    partners: ["Heineken", "CocaCola"],
  },
];

interface ServiceCardProps {
  service: (typeof servicesData)[0];
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="relative w-full h-[655px]">
      {/* Image - Clickable */}
      <Link
        href={service.link}
        className="absolute left-0 right-0 top-[20px] pb-[26px] block group"
      >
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
      <div className="absolute left-0 right-0 top-[377px] pb-[13px]">
        <Link
          href={service.link}
          className="hover:text-brand-gold-light transition-colors"
        >
          <h3 className="text-brand-gold-main text-[18px] font-semibold tracking-[0.5px] uppercase leading-normal text-center">
            {service.title}
          </h3>
        </Link>
      </div>

      {/* Description */}
      <div className="absolute left-0 right-0 top-[406px] px-[20px] pb-[20px]">
        <p className="text-lp-text-muted text-[14px] font-normal leading-[22.4px] text-center">
          {service.description}
        </p>
      </div>

      {/* Button */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[510px]">
        <Link href={service.link} className="btn-primary">
          LEARN MORE
        </Link>
      </div>

      {/* Partner Logos Marquee */}
      <div className="absolute left-0 right-0 top-[579px] px-[24px]">
        <div className="border-t border-lp-border-strong pt-[20px]">
          <Marquee autoFill speed={30} pauseOnHover>
            <div className="flex items-center gap-6 mr-6 opacity-60">
              <Image
                src="/partners/heineken.svg"
                alt="Heineken"
                width={60}
                height={30}
                className="h-[30px] w-auto grayscale"
              />
              <Image
                src="/partners/fifa.svg"
                alt="FIFA"
                width={60}
                height={30}
                className="h-[30px] w-auto grayscale"
              />
              <Image
                src="/partners/nike.svg"
                alt="Nike"
                width={60}
                height={30}
                className="h-[30px] w-auto grayscale"
              />
              <Image
                src="/partners/laliga.svg"
                alt="LaLiga"
                width={80}
                height={40}
                className="h-[40px] w-auto grayscale"
              />
              <Image
                src="/partners/fcb.svg"
                alt="FCB"
                width={60}
                height={30}
                className="h-[30px] w-auto grayscale"
              />
              <Image
                src="/partners/inte-minland.svg"
                alt="Inter Milan"
                width={60}
                height={30}
                className="h-[30px] w-auto grayscale"
              />
              <Image
                src="/partners/stars.svg"
                alt="Stars"
                width={60}
                height={30}
                className="h-[30px] w-auto grayscale"
              />
            </div>
          </Marquee>
        </div>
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
          Sports Marketing Program
        </h2>
        <div className="w-16 h-[2px] bg-brand-gold-main mx-auto mt-4" />
      </div>

      {/* Desktop: 3 cards side by side with dividers */}
      <div className="hidden lg:flex items-start justify-center w-full container-custom relative">
        <div className="flex-1 min-w-0">
          <ServiceCard service={servicesData[0]} />
        </div>

        {/* Vertical Divider 1 */}
        <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />

        <div className="flex-1 min-w-0">
          <ServiceCard service={servicesData[1]} />
        </div>

        {/* Vertical Divider 2 */}
        <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />

        <div className="flex-1 min-w-0">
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
