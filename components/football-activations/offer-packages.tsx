"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";
import { Routes } from "@/routes";

const packages = [
  {
    image: "/d295648c8f908e8860019e5036ef872e994efb25.png",
    title: "Interactive Fan Zone Activation",
    price: "€100k",
  },
  {
    image: "/db5f674e243f63840c0d5076254737bc0837b8f6.png",
    title: "Matchday Skill Challenges",
    price: "€80k",
  },
  {
    image: "/f32287e3e3e4823135645133e7aaec59286f768d.png",
    title: "Augmented Reality Experience Booths",
    price: "€80k",
  },
  {
    image: "/7afaf713b517114d8443772e780543528229b9e7.png",
    title: "VIP Fan Meet\u2011Ups",
    price: "€60k",
  },
];

interface PackageCardProps {
  pkg: (typeof packages)[0];
}

function PackageCard({ pkg }: PackageCardProps) {
  return (
    <div className="relative w-full h-[550px] group">
      {/* Image */}
      <div className="absolute left-0 right-0 top-0 h-[324px] pb-6">
        <div className="relative w-full h-[300px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] transition-shadow">
          <Image
            src={pkg.image}
            alt={pkg.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Title */}
      <div className="absolute left-0 right-0 top-[324px] pb-4 min-h-[40px]">
        <h3 className="text-brand-gold-main text-[24px] font-semibold uppercase tracking-[1px] leading-normal">
          {pkg.title}
        </h3>
      </div>

      {/* Price */}
      <div className="absolute left-0 right-0 top-[390px] pb-8">
        <p className="text-lp-text-muted text-[15px] leading-[24px]">
          From{" "}
          <span className="text-brand-gold-main font-semibold">
            {pkg.price}
          </span>
        </p>
      </div>

      {/* Button */}
      <Link
        href={Routes.applyNowWithProgramSubcategory("sports-marketing", 6)}
        className="btn-primary absolute bottom-0 left-0"
      >
        Get Proposal
      </Link>
    </div>
  );
}

export default function OfferPackages() {
  return (
    <section className="dark-section relative w-full bg-[rgba(0,0,0,0.96)] border-t border-b border-[rgba(255,255,255,0.05)] py-[60px] lg:py-[75px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px] lg:mb-[16px]">
            Activation Offer Packages
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal leading-[1.6]">
            Scalable experiences for every campaign objective and budget.
          </p>
        </div>

        {/* Packages - Desktop */}
        <div className="hidden lg:flex items-start justify-center w-full">
          {packages.map((pkg, index) => (
            <React.Fragment key={index}>
              <div className="flex-1">
                <PackageCard pkg={pkg} />
              </div>
              {index < packages.length - 1 && (
                <div className="h-[550px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Packages Carousel - Mobile/Tablet */}
        <div className="lg:hidden">
          <CardCarousel>
            {packages.map((pkg, index) => (
              <div key={index} className="px-2">
                <PackageCard pkg={pkg} />
              </div>
            ))}
          </CardCarousel>
        </div>
      </div>
    </section>
  );
}
