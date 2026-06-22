"use client";

import * as React from "react";
import { useGetProgramCategoriesAdmin, useGetProgramSubcategoriesAdmin } from "@/hooks/use-programs-admin";
import type { ProgramCategory, ProgramSubcategory } from "@/services/programs";
import { Routes } from "@/routes";
import CategoryOverview from "@/components/program/category-overview";

interface LandingCategorySectionProps {
  categorySlug: string; // API slug e.g. football_tourism
  fallbackTitle?: string;
}

export default function LandingCategorySection({
  categorySlug,
  fallbackTitle,
}: LandingCategorySectionProps) {
  const { data: categoriesResponse, isLoading: isLoadingCats } =
    useGetProgramCategoriesAdmin();
  const categories = (categoriesResponse?.data || []).filter(
    (c: ProgramCategory) => c.status,
  );

  const category = categories.find((c) => c.slug === categorySlug);

  const { data: subcategoriesResponse, isLoading: isLoadingSubs } =
    useGetProgramSubcategoriesAdmin(category?.id ?? 0, !!category?.id);

  const subcategories = (subcategoriesResponse?.data?.subcategories || []).filter(
    (s: ProgramSubcategory) => s.status,
  );

  const title = category?.name || fallbackTitle || "Programs";
  const description = category?.description;

  if (isLoadingCats || (category?.id && isLoadingSubs)) {
    return (
      <CategoryOverview
        categoryName={title}
        categorySlug={categorySlug}
        description={description}
        subcategories={[]}
      />
    );
  }

  return (
    <CategoryOverview
      categoryName={title}
      categorySlug={categorySlug}
      description={description}
      subcategories={subcategories}
      getSubcategoryHref={(subcategory) =>
        Routes.programLandingSubcategory(categorySlug, subcategory.slug, subcategory.id)
      }
    />
  );
}

