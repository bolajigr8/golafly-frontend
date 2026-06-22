"use client";

import ProgramsGrid from "@/components/program/programs-grid";
import { useGetProgramCategoriesAdmin, useGetProgramSubcategoriesAdmin } from "@/hooks/use-programs-admin";
import { useGetProgramsBySubcategory } from "@/hooks/use-programs";
import type { ProgramCategory, ProgramSubcategory } from "@/services/programs";

export default function Venues() {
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
    (s) => s.slug === "iconic_football_venues",
  );

  const { data: programs, isLoading } = useGetProgramsBySubcategory(
    subcategory?.id ?? 0,
  );

  return (
    <ProgramsGrid
      programs={programs || []}
      subcategoryName={subcategory?.name || "Iconic Football Venues"}
      loading={isLoading && !!subcategory?.id}
    />
  );
}
