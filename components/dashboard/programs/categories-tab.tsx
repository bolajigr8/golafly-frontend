"use client";

import { useState } from "react";
import { useGetProgramCategoriesAdmin } from "@/hooks/use-programs-admin";
import {
  useGetProgramSubcategoriesAdmin,
  useProgramMutations,
} from "@/hooks/use-programs-admin";
import CustomTable from "@/components/shared/CustomTable";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Eye } from "lucide-react";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import type { ProgramCategory, ProgramSubcategory } from "@/services/programs";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";

const SubcategoryListSkeleton = () => (
  <div className="space-y-3 px-4 py-2">
    {Array.from({ length: 3 }).map((_, index) => (
      <div
        key={index}
        className="h-20 rounded-2xl bg-dash-surface/70 animate-pulse"
      />
    ))}
  </div>
);

export default function ProgramCategoriesTab() {
  const { data: categoriesResponse, isLoading: isLoadingCats } =
    useGetProgramCategoriesAdmin();
  const { toggleCategoryStatus } = useProgramMutations();

  const [selectedCategory, setSelectedCategory] =
    useState<ProgramCategory | null>(null);
  const [isSubcategorySheetOpen, setIsSubcategorySheetOpen] = useState(false);

  const categories = categoriesResponse?.data || [];

  const headers = ["ID", "Name", "Slug", "Status", "Actions"];
  const headerKeyMap = {
    ID: "id_cell",
    Name: "name_cell",
    Slug: "slug_cell",
    Status: "status_cell",
    Actions: "actions_cell",
  };

  const tableData = categories.map((cat: ProgramCategory) => ({
    ...cat,
    id_cell: (
      <span className="text-dash-text-dim text-xs font-mono">{cat.id}</span>
    ),
    name_cell: <span className="font-semibold text-dash-text">{cat.name}</span>,
    slug_cell: <span className="text-dash-text-muted">{cat.slug}</span>,
    status_cell: (
      <div className="flex items-center">
        <Switch
          checked={cat.status}
          onCheckedChange={() => toggleCategoryStatus.mutate(cat.id)}
          disabled={toggleCategoryStatus.isPending}
          className="data-[state=checked]:bg-dash-gold"
        />
        <span
          className={`ml-3 text-[10px] font-bold uppercase ${cat.status ? "text-dash-green" : "text-dash-text-dim"}`}
        >
          {cat.status ? "Active" : "Inactive"}
        </span>
      </div>
    ),
    actions_cell: (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setSelectedCategory(cat);
          setIsSubcategorySheetOpen(true);
        }}
        className="h-8 gap-2 text-dash-text-dim hover:text-dash-gold hover:bg-dash-gold/5"
      >
        <Eye className="size-4" />
        View Subcategories
      </Button>
    ),
  }));

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Program Categories"
        textClassName=" mt-[15px] mb-0"

      />

      <CardContent className="p-0 mt-[12px]">
        <FetchLoadingAndEmptyState
          isLoading={isLoadingCats}
          numberOfSkeleton={1}
          contentClassName="block"
          data={categories.length}
          emptyState={<CustomTableEmptyState headers={headers} />}
          skeleton={<CustomTableSkeleton headers={headers} rows={3} />}
        >
          <CustomTable
            headers={headers}
            headerKeyMap={headerKeyMap}
            data={tableData}
            className={isLoadingCats ? "opacity-50 pointer-events-none" : ""}
          />
        </FetchLoadingAndEmptyState>
      </CardContent>

      {/* Subcategories Management Sheet */}
      <BaseListSheet
        isOpen={isSubcategorySheetOpen}
        onClose={() => setIsSubcategorySheetOpen(false)}
        headerLines={["Subcategories"]}
      >
        {selectedCategory && (
          <SubcategoryList categoryId={selectedCategory.id} />
        )}
      </BaseListSheet>
    </Card>
  );
}

function SubcategoryList({ categoryId }: { categoryId: number }) {
  const { data: subcatsResponse, isLoading } =
    useGetProgramSubcategoriesAdmin(categoryId);

  const subcategoryData = subcatsResponse?.data;
  const subcategories = subcategoryData?.subcategories || [];

  return (
    <div className="mt-4 space-y-4 px-4 pb-4">
      <FetchLoadingAndEmptyState
        isLoading={isLoading}
        data={subcategories.length}
        numberOfSkeleton={1}
        contentClassName="block"
        emptyState={
          <div className="py-12 text-center text-sm text-dash-text-dim italic">
            No subcategories found.
          </div>
        }
        skeleton={<SubcategoryListSkeleton />}
      >
        <div className="space-y-3">
          {subcategories.map((sub: ProgramSubcategory) => (
            <div
              key={sub.id}
              className="flex flex-col gap-2 rounded-sm border border-dash-border bg-dash-surface p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-dash-text">
                    {sub.name}
                  </div>
                  <div className="text-xs text-dash-text-muted mt-1 truncate">
                    {sub.slug}
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    sub.status
                      ? "bg-dash-green/10 text-dash-green"
                      : "bg-dash-red/10 text-dash-red"
                  }`}
                >
                  {sub.status ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FetchLoadingAndEmptyState>
    </div>
  );
}
