"use client";

import { ProgramCategory, ProgramSubcategory } from "@/services/programs";
import CategoryOverview from "@/components/program/category-overview";
import ExploreSection from "@/components/home/ExploreSection";

interface CategoryPageClientProps {
  category: ProgramCategory;
  subcategories: ProgramSubcategory[];
}

export default function CategoryPageClient({
  category,
  subcategories,
}: CategoryPageClientProps) {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-b from-lp-bg to-lp-bg py-[80px] lg:py-[120px] px-custom">
        <div className="relative text-center max-w-[800px] mx-auto">
          <h1 className="text-brand-gold-main text-[32px] lg:text-[56px] font-bold tracking-[2px] uppercase leading-tight mb-[24px]">
            {category.name}
          </h1>
          <div className="w-16 h-[2px] bg-brand-gold-main mx-auto" />
        </div>
      </section>

      {/* Category Overview with Subcategories */}
      <CategoryOverview
        categoryName={category.name}
        categorySlug={category.slug}
        subcategories={subcategories}
      />

      <ExploreSection categorySlug={category.slug} />
    </main>
  );
}
