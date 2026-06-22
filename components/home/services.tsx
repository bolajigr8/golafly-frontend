"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useGetProgramCategoriesAdmin } from "@/hooks/use-programs-admin";
import { CATEGORY_DISPLAY_CONFIG } from "@/constants/program-category-config";
import { Routes } from "@/routes";
import { ProgramCategory } from "@/services/programs";
import CardCarousel from "../shared/CardCarousel";
import { Skeleton } from "@/components/ui/skeleton";

interface CategoryConfig {
  titleColor1?: string;
  titleColor2?: string;
  homePageImage?: string;
}

interface ServiceCardProps {
  category: ProgramCategory;
  config: CategoryConfig;
}

const ServiceCard = ({ category, config }: ServiceCardProps) => {
  // Extract title parts (hardcode for known categories)
  const titleParts: Record<number, { title1: string; title2: string }> = {
    1: { title1: "Football", title2: "Tourism" },
    2: { title1: "Sports", title2: "Marketing" },
    3: { title1: "Player", title2: "Management" },
  };

  const { title1 = "", title2 = "" } = titleParts[category.id] || {};
  const landingHref = Routes.programLandingCategory(category.slug);

  return (
    <div className="relative w-full h-[655px]">
      {/* Title */}
      <Link
        href={landingHref}
        className="absolute left-0 right-0 top-[20px] flex flex-col items-center pb-[26px] cursor-pointer hover:opacity-80 transition-opacity"
      >
        <h2
          className="text-[28px] font-bold uppercase leading-[33.6px] tracking-[1px]"
          style={{ color: config?.titleColor1 }}
        >
          {title1}
        </h2>
        <h2
          className="text-[28px] font-bold uppercase leading-[33.6px] tracking-[1px]"
          style={{ color: config?.titleColor2 }}
        >
          {title2}
        </h2>
      </Link>

      {/* Image */}
      <Link
        href={landingHref}
        className="absolute left-0 right-0 top-[111px] pb-[26px] block cursor-pointer group"
      >
        <div className="relative w-full h-[331px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] transition-shadow">
          <Image
            src={config?.homePageImage || "/golafly/placeholder.png"}
            alt={category.name}
            fill
            className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
              category.id === 1 ? "object-top" : ""
            }`}
          />
        </div>
      </Link>

      {/* Description */}
      <div className="absolute left-0 right-0 top-[468px] px-[20px] pb-[20px]">
        <p className="text-lp-text-muted text-[14px] leading-[22.4px] text-center">
          {category.description}
        </p>
      </div>

      {/* Button */}
      <Link
        href={landingHref}
        className="btn-primary absolute bottom-0 left-1/2 -translate-x-1/2"
      >
        Learn More
      </Link>
    </div>
  );
};

const Services = () => {
  const { data: categoriesResponse, isLoading } =
    useGetProgramCategoriesAdmin();
  const categories = (categoriesResponse?.data || []).filter(
    (cat: ProgramCategory) => cat.status,
  );

  if (isLoading) {
    return (
      <section
        id="programs"
        className="bg-lp-bg transition-colors duration-300 w-full px-custom py-20 relative"
      >
        <div className="relative text-center mb-12">
          <h2 className="text-brand-gold-main text-[32px] lg:text-[40px] font-bold tracking-[2px] uppercase">
            Programs
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold-main mx-auto mt-4" />
        </div>
        <div className="hidden lg:flex items-start justify-center w-full container-custom relative gap-8">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-[33%] h-[720px]" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="programs"
      className="bg-lp-bg transition-colors duration-300 w-full px-custom py-20 relative"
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
          Programs
        </h2>
        <div className="w-16 h-[2px] bg-brand-gold-main mx-auto mt-4" />
      </div>
      <div className="hidden lg:flex items-start justify-center  w-full container-custom relative">
        {categories.map((category: ProgramCategory, idx: number) => (
          <React.Fragment key={category.id}>
            {idx > 0 && (
              <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4" />
            )}
            <div className="w-[418.66px]">
              <ServiceCard
                category={category}
                config={CATEGORY_DISPLAY_CONFIG[category.id]}
              />
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Mobile/Tablet View - Carousel */}
      <div className="lg:hidden container-custom relative">
        <CardCarousel>
          {categories.map((category: ProgramCategory) => (
            <div key={category.id} className="px-2">
              <ServiceCard
                category={category}
                config={CATEGORY_DISPLAY_CONFIG[category.id]}
              />
            </div>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
};

export default Services;
