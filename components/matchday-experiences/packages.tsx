"use client";

import ProgramsGrid from "@/components/program/programs-grid";
import { useGetProgramCategoriesAdmin, useGetProgramSubcategoriesAdmin } from "@/hooks/use-programs-admin";
import { useGetProgramsBySubcategory } from "@/hooks/use-programs";
import type { ProgramCategory, ProgramSubcategory } from "@/services/programs";

export default function Packages() {
  const { data: categoriesResponse } = useGetProgramCategoriesAdmin();
  const categories = (categoriesResponse?.data || []).filter(
    (c: ProgramCategory) => c.status,
  );
  const category = categories.find((c) => c.slug === "football_tourism");

  const { data: subcategoriesResponse } = useGetProgramSubcategoriesAdmin(
    category?.id ?? 0,
    !!category?.id,
  );
  const subcategories = (subcategoriesResponse?.data?.subcategories || []).filter(
    (s: ProgramSubcategory) => s.status,
  );
  const subcategory = subcategories.find(
    (s) => s.slug === "match_day_travel_experiences",
  );

  const { data: programs, isLoading } = useGetProgramsBySubcategory(
    subcategory?.id ?? 0,
  );

  return (
    <ProgramsGrid
      programs={programs || []}
      subcategoryName={subcategory?.name || "Match Day Travel Experiences"}
      loading={isLoading && !!subcategory?.id}
    />
  );
}
