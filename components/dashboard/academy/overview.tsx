"use client";

import { useState } from "react";
import { Plus, Search, MapPin, Edit2, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { useGetAcademiesAdmin } from "@/hooks/useGetAcademies";
import { AcademyDetailsSheet } from "./academy-details-sheet";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import AcademyFormSheet from "./academy-form-sheet";
import CustomDialog from "@/components/shared/CustomDialog";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";
import { AcademyService, type Academy } from "@/services/academy";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "@/models/query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-utils";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";

export default function AcademyOverview() {
  const queryClient = useQueryClient();
  const { data: academiesData, isLoading } = useGetAcademiesAdmin();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sheet states
  const [selectedAcademy, setSelectedAcademy] = useState<Academy | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  
  // Dialog states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [academyToDelete, setAcademyToDelete] = useState<Academy | null>(null);

  const deleteMutation = useMutation({
    mutationFn: (id: number) => AcademyService.deleteAcademy(id),
    onSuccess: (res) => {
      toast.success(res.message || "Academy deleted successfully");
      queryClient.invalidateQueries({ queryKey: [QueryKeys.Get_Academies_Admin] });
      setIsDeleteDialogOpen(false);
      setAcademyToDelete(null);
    },
    onError: (error: Error) => {
      toast.error(getErrorMessage(error, "Failed to delete academy"));
    }
  });

  const headers = ["Academy Name", "Location", "Age Range", "Price", "Status", "Actions"];
  
  const headerKeyMap = {
    "Academy Name": "name_cell",
    "Location": "location_cell",
    "Age Range": "age_cell",
    "Price": "price_cell",
    "Status": "status_cell",
    "Actions": "actions_cell",
  };

  const academies = academiesData?.data || [];
  const filteredAcademies = academies.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tableData = filteredAcademies.map((row) => ({
    ...row,
    name_cell: (
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-sm bg-dash-surface overflow-hidden border border-dash-border shrink-0">
          {row.primary_image_url ? (
            <img src={row.primary_image_url?.replace(/^http:\/\/localhost\//, "https://api.golafly.com/")} alt="" className="size-full object-cover" />
          ) : (
            <div className="size-full flex items-center justify-center text-dash-text-dim">
              <Plus className="size-4" />
            </div>
          )}
        </div>
        <div>
          <div className="font-medium text-dash-text">{row.name}</div>
        </div>
      </div>
    ),
    location_cell: (
      <div className="flex items-center gap-1.5 text-dash-text-muted">
        <MapPin className="size-3.5 text-dash-gold" />
        <span>{row.city}, {row.country_code}</span>
      </div>
    ),
    age_cell: (
      <span className="text-dash-text-muted">{row.age_min} - {row.age_max} yrs</span>
    ),
    price_cell: (
      <div className="font-semibold text-dash-gold">
        {row.price_currency} {Number(row.price_from).toLocaleString()}
      </div>
    ),
    status_cell: (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
        row.status 
          ? "bg-dash-green/10 text-dash-green border-dash-green/20" 
          : "bg-dash-red/10 text-dash-red border-dash-red/20"
      }`}>
        {row.status ? "Active" : "Inactive"}
      </span>
    ),
    actions_cell: (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedAcademy(row);
            setIsDetailsOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Eye className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedAcademy(row);
            setFormMode("edit");
            setIsFormOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Edit2 className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setAcademyToDelete(row);
            setIsDeleteDialogOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-red hover:bg-dash-red/5"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Academy Overview"
        textClassName=" mt-[15px] mb-0"
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search academies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
        <Button 
          onClick={() => {
            setSelectedAcademy(null);
            setFormMode("create");
            setIsFormOpen(true);
          }}
          variant={'custom_outline'}
          className="flex items-center"
          // className="bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-semibold gap-2"
        >
          <Plus className="size-4" />
          Add Academy
        </Button>
      </div>

      <CardContent className="p-0 mt-[12px]">

     <div className="w-full">
       <FetchLoadingAndEmptyState
        isLoading={isLoading}
          numberOfSkeleton={1}
                    contentClassName="block"

        data={academiesData?.data?.length ?? 0}
        emptyState={<CustomTableEmptyState headers={headers}  />}
      skeleton={<CustomTableSkeleton headers={headers} rows={4} />}
      >
        <CustomTable
        headers={headers}
        headerKeyMap={headerKeyMap}
        data={tableData}
        className={isLoading ? "opacity-50 pointer-events-none" : ""}
      />
          </FetchLoadingAndEmptyState>
          </div>
    </CardContent>

      {/* Details Sheet */}
      <AcademyDetailsSheet
        academy={selectedAcademy}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setSelectedAcademy(null);
        }}
      />

      {/* Form Sheet */}
      <AcademyFormSheet
        mode={formMode}
        academy={selectedAcademy}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />

      {/* Delete Dialog */}
      <CustomDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Academy"
        description={`Are you sure you want to delete "${academyToDelete?.name}"? This action cannot be undone.`}
        triggerComponent={<></>}
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => setIsDeleteDialogOpen(false)}
            className="border-dash-border text-dash-text hover:bg-dash-surface"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => academyToDelete && deleteMutation.mutate(academyToDelete.id)}
            disabled={deleteMutation.isPending}
            className="bg-dash-red hover:bg-dash-red/90 text-white"
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete Academy"}
          </Button>
        </div>
      </CustomDialog>
    </Card>
  );
}
