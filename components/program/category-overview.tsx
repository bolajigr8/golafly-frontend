"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import CardCarousel from "@/components/shared/CardCarousel";
import { ProgramSubcategory } from "@/services/programs";
import { Routes } from "@/routes";
import { getSubcategoryImage } from "@/constants/program-category-config";

interface CategoryOverviewProps {
  categoryName: string;
  categorySlug: string;
  description?: string;
  subcategories: ProgramSubcategory[];
  getSubcategoryHref?: (subcategory: ProgramSubcategory) => string;
}

const SubcategoryCard = ({
  subcategory,
  categorySlug,
  href,
}: {
  subcategory: ProgramSubcategory;
  categorySlug: string;
  href?: string;
}) => {
  const detailLink = href ?? Routes.programSubcategory(categorySlug, subcategory.id);
  const imageSrc = subcategory.image?.trim() || getSubcategoryImage(subcategory.slug);

  return (
    <div className="relative w-full h-[655px]">
      {/* Image - Clickable */}
      <Link
        href={detailLink}
        className="absolute left-0 right-0 top-[20px] pb-[26px] block group"
      >
        <div className="relative w-full h-[331px] overflow-hidden cursor-pointer shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] transition-shadow">
          <Image
            src={imageSrc}
            alt={subcategory.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Heading - Clickable */}
      <div className="absolute left-0 right-0 top-[377px] pb-[13px]">
        <Link
          href={detailLink}
          className="hover:text-brand-gold-light transition-colors"
        >
          <h3 className="text-brand-gold-main text-[18px] font-semibold uppercase tracking-[0.5px] leading-normal text-center">
            {subcategory.name}
          </h3>
        </Link>
      </div>

      {/* Description */}
      <div className="absolute left-0 right-0 top-[406px] px-[20px] pb-[20px]">
        <p className="text-lp-text-muted text-[14px] font-normal leading-[22.4px] text-center">
          {subcategory.description}
        </p>
      </div>

      {/* Button */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[510px]">
        <Link href={detailLink} className="btn-primary">
          LEARN MORE
        </Link>
      </div>
    </div>
  );
};

export default function CategoryOverview({
  categoryName,
  categorySlug,
  description,
  subcategories,
  getSubcategoryHref,
}: CategoryOverviewProps) {
  if (!subcategories || subcategories.length === 0) {
    return (
      <section className="bg-lp-bg transition-colors duration-300 w-full px-custom py-20 relative">
        <div className="relative text-center">
          <h2 className="text-brand-gold-main text-[32px] lg:text-[40px] font-bold tracking-[2px] uppercase">
            {categoryName}
          </h2>
          <p className="text-lp-text-muted mt-4">
            No subcategories available at this time.
          </p>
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
          {categoryName}
        </h2>
        {description && (
          <p className="text-lp-text-muted text-[15px] leading-[24px] mt-4 max-w-[600px] mx-auto">
            {description}
          </p>
        )}
        <div className="w-16 h-[2px] bg-brand-gold-main mx-auto mt-4" />
      </div>

      {/* Desktop Version */}
      {subcategories.length <= 3 ? (
        <div className="hidden lg:flex items-start justify-center w-full container-custom relative">
          {subcategories.map((subcategory, index) => (
            <Fragment key={subcategory.id}>
              <div className="flex-1 min-w-0 max-w-[420px]">
                <SubcategoryCard
                  subcategory={subcategory}
                  categorySlug={categorySlug}
                  href={getSubcategoryHref?.(subcategory)}
                />
              </div>
              {index < subcategories.length - 1 && (
                <div className="h-[720px] w-px bg-gradient-to-b from-transparent via-[var(--carousel-divider)] to-transparent mx-4 shrink-0" />
              )}
            </Fragment>
          ))}
        </div>
      ) : (
        <div className="hidden lg:grid lg:grid-cols-3 gap-8 container-custom relative">
          {subcategories.map((subcategory) => (
            <SubcategoryCard
              key={subcategory.id}
              subcategory={subcategory}
              categorySlug={categorySlug}
              href={getSubcategoryHref?.(subcategory)}
            />
          ))}
        </div>
      )}

      {/* Mobile/Tablet Version - Carousel */}
      <div className="lg:hidden container-custom relative">
        <CardCarousel>
          {subcategories.map((subcategory) => (
            <div key={subcategory.id} className="px-2">
              <SubcategoryCard
                subcategory={subcategory}
                categorySlug={categorySlug}
                href={getSubcategoryHref?.(subcategory)}
              />
            </div>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
