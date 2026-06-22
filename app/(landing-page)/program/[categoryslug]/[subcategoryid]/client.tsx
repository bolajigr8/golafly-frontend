"use client";

import Link from "next/link";
import { Program } from "@/services/programs";
import ProgramsGrid from "@/components/program/programs-grid";
import ExploreSection from "@/components/home/ExploreSection";
import { Routes } from "@/routes";

interface SubcategoryPageClientProps {
  categorySlug: string;
  subcategoryId: number;
  programs: Program[];
}

export default function SubcategoryPageClient({
  categorySlug,
  programs,
}: SubcategoryPageClientProps) {
  // Get subcategory name from programs if available
  const subcategoryName =
    programs.length > 0 && programs[0].program_subcategory
      ? programs[0].program_subcategory.name
      : "Programs";

  return (
    <main>
      {/* Breadcrumb Section */}
      <section className="relative w-full bg-lp-bg py-[20px] lg:py-[30px] px-custom border-b border-lp-border-strong">
        <div className="w-full max-w-[1360px] mx-auto px-[20px] lg:px-[60px]">
          <div className="flex items-center gap-[8px] text-[14px]">
            <Link
              href={Routes.home}
              className="text-brand-gold-main hover:text-brand-gold-light transition-colors"
            >
              Home
            </Link>
            <span className="text-lp-text-subtle">/</span>
            <Link
              href={Routes.programCategory(categorySlug)}
              className="text-brand-gold-main hover:text-brand-gold-light transition-colors capitalize"
            >
              {categorySlug.replace(/-/g, " ")}
            </Link>
            <span className="text-lp-text-subtle">/</span>
            <span className="text-lp-text-muted capitalize">
              {subcategoryName.replace(/-/g, " ")}
            </span>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <ProgramsGrid
        programs={programs}
        subcategoryName={subcategoryName}
        loading={false}
      />

      <ExploreSection categorySlug={categorySlug} />
    </main>
  );
}
