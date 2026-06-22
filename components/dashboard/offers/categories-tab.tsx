"use client";

import { useGetOfferCategories } from "@/hooks/use-offers";
import CustomTable from "@/components/shared/CustomTable";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { OffersService, type OfferCategory } from "@/services/offers";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-utils";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";

export default function OffersCategories() {
  const queryClient = useQueryClient();
  const { data: categoriesData, isLoading } = useGetOfferCategories();

  const toggleMutation = useMutation({
    mutationFn: (id: number) => OffersService.toggleOfferCategoryStatus(id),
    onSuccess: (res) => {
      toast.success(res.message || "Category status toggled");
      queryClient.invalidateQueries({ queryKey: ["offer-categories"] });
    },
    onError: (err: any) => {
      toast.error(getErrorMessage(err, "Failed to toggle status"));
    }
  });

  const categories = categoriesData || [];

  const headers = ["ID", "Name", "Slug", "Status Toggler"];
  const headerKeyMap = {
    "ID": "id_cell",
    "Name": "name_cell",
    "Slug": "slug_cell",
    "Status Toggler": "toggler_cell",
  };

  const tableData = categories.map((cat: OfferCategory) => ({
    ...cat,
    id_cell: <span className="text-dash-text-dim text-xs font-mono">{cat.id}</span>,
    name_cell: <span className="font-semibold text-dash-text">{cat.name}</span>,
    slug_cell: <span className="text-dash-text-muted">{cat.slug}</span>,
    toggler_cell: (
      <div className="flex items-center">
        <Switch 
          checked={cat.status}
          onCheckedChange={() => toggleMutation.mutate(cat.id)}
          disabled={toggleMutation.isPending}
          className="data-[state=checked]:bg-dash-gold"
        />
        <span className={`ml-3 text-[10px] font-bold uppercase tracking-wider ${cat.status ? "text-dash-green" : "text-dash-text-dim"}`}>
          {cat.status ? "Active" : "Inactive"}
        </span>
      </div>
    ),
  }));

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Offer Categories"
        textClassName=" mt-[15px] mb-0"
      />
      
      <CardContent className="p-0 mt-[12px]">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          contentClassName="block"
          numberOfSkeleton={1}
          data={categories.length}
          emptyState={<CustomTableEmptyState headers={headers} />}
          skeleton={<CustomTableSkeleton headers={headers} rows={3} />}
        >
          <CustomTable
            headers={headers}
            headerKeyMap={headerKeyMap}
            data={tableData}
            className={isLoading || toggleMutation.isPending ? "opacity-50 pointer-events-none" : ""}
          />
        </FetchLoadingAndEmptyState>
      </CardContent>
    </Card>
  );
}
