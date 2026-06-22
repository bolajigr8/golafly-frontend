"use client";

import Image from "next/image";
import Link from "next/link";
import CardCarousel from "@/components/shared/CardCarousel";
import { Program } from "@/services/programs";
import { Routes } from "@/routes";
import { stripHtmlToText } from "@/lib/content-normalizers";

interface ProgramsGridProps {
  programs: Program[];
  subcategoryName: string;
  loading?: boolean;
}

const ProgramCard = ({ program }: { program: Program }) => {
  const detailLink = Routes.packageDetail(String(program.id));
  const descriptionText = stripHtmlToText(program.description);

  return (
    <div className="bg-lp-bg-alt rounded-[4px] overflow-hidden h-full group">
      {/* Program Image */}
      <Link
        href={detailLink}
        className="relative w-full h-[200px] lg:h-[280px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.5)] group-hover:shadow-[0px_20px_40px_0px_rgba(0,0,0,0.7)] transition-shadow block overflow-hidden"
      >
        {program.gallery && program.gallery[0] ? (
          <Image
            src={program.gallery[0]}
            alt={program.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-lp-border-strong flex items-center justify-center">
            <span className="text-lp-text-muted">No image</span>
          </div>
        )}
      </Link>

      {/* Program Content */}
      <div className="p-[24px] lg:p-[32px]">
        {/* Title */}
        <Link
          href={detailLink}
          className="hover:text-brand-gold-light transition-colors"
        >
          <h3 className="text-lp-text-heading text-[20px] lg:text-[24px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[8px]">
            {program.title}
          </h3>
        </Link>

        {/* Location */}
        {program.location && (
          <p className="text-lp-text-subtle text-[13px] lg:text-[14px] font-normal leading-[1.6] mb-[20px] lg:mb-[24px]">
            📍 {program.location}
          </p>
        )}

        {/* Description */}
        {descriptionText && (
          <p className="text-lp-text-muted text-[13px] lg:text-[14px] font-normal leading-[1.6] mb-[20px] lg:mb-[24px] line-clamp-3">
            {descriptionText}
          </p>
        )}

        {/* Highlights */}
        {program.highlights && program.highlights.length > 0 && (
          <div className="space-y-[8px] mb-[20px] lg:mb-[24px]">
            {program.highlights.slice(0, 2).map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-[8px]">
                <span className="text-brand-gold-main text-[14px]">⚽</span>
                <p className="text-lp-text-muted text-[12px] lg:text-[13px] font-normal leading-[1.4]">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-[20px] lg:pt-[24px] border-t border-lp-border-strong">
          {program.price_from && (
            <p className="text-lp-text-subtle text-[13px] lg:text-[14px] font-normal leading-[1.6]">
              From {program.price_currency} {program.price_from}
            </p>
          )}
          <Link href={detailLink} className="btn-primary ml-auto">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function ProgramsGrid({
  programs,
  subcategoryName,
  loading = false,
}: ProgramsGridProps) {
  if (loading) {
    return (
      <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
        <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
          <div className="text-center">
            <p className="text-lp-text-muted">Loading programs...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!programs || programs.length === 0) {
    return (
      <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
        <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
          <div className="text-center">
            <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px]">
              {subcategoryName}
            </h2>
            <p className="text-lp-text-muted text-[14px] lg:text-[16px]">
              No programs available at this time.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full bg-lp-bg py-[60px] lg:py-[80px]">
      <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
        {/* Section Header */}
        <div className="text-center mb-[40px] lg:mb-[60px]">
          <h2 className="text-lp-text-heading text-[28px] lg:text-[40px] font-bold leading-[1.2] tracking-[0.5px] uppercase mb-[12px]">
            <span className="text-brand-gold-main">{subcategoryName}</span>{" "}
            Programs
          </h2>
          <p className="text-lp-text-subtle text-[14px] lg:text-[16px] font-normal leading-[1.6] max-w-[600px] mx-auto">
            Explore our carefully curated {subcategoryName.toLowerCase()}{" "}
            programs and find the perfect match for your journey.
          </p>
        </div>

        {/* Programs Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 gap-[20px] lg:gap-[32px]">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        {/* Programs Carousel - Mobile */}
        <div className="md:hidden">
          <CardCarousel>
            {programs.map((program) => (
              <div key={program.id} className="px-2">
                <ProgramCard program={program} />
              </div>
            ))}
          </CardCarousel>
        </div>
      </div>
    </section>
  );
}
