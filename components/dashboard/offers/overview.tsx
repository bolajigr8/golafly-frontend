"use client";

import { useState } from "react";
import { Plus, Search, MapPin, Edit2, Trash2, Eye, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { useGetOffers } from "@/hooks/use-offers";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import CustomDialog from "@/components/shared/CustomDialog";
import { OffersService, type Offer } from "@/services/offers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-utils";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import OfferFormSheet from "./offer-form-sheet";
import OfferDetailsSheet from "./offer-details-sheet";
import OfferPhotoSheet from "./offer-photo-sheet";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";
import { Save } from "lucide-react";

export default function OffersOverview() {
  const queryClient = useQueryClient();
  const { data: offersData, isLoading } = useGetOffers();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Sheet states
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  
  // Dialog states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [offerToDelete, setOfferToDelete] = useState<Offer | null>(null);

  const deleteMutation = useMutation({
    mutationFn: (id: number) => OffersService.deleteOffer(id),
    onSuccess: (res) => {
      toast.success(res.message || "Offer deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["offers"] });
      setIsDeleteDialogOpen(false);
      setOfferToDelete(null);
    },
    onError: (error: Error) => {
      toast.error(getErrorMessage(error, "Failed to delete offer"));
    }
  });

  const headers = ["Title", "Category", "Deadline", "Status", "Actions"];
  
  const headerKeyMap = {
    "Title": "title_cell",
    "Category": "category_cell",
    "Deadline": "deadline_cell",
    "Status": "status_cell",
    "Actions": "actions_cell",
  };

  const offers = offersData || [];
  const filteredOffers = offers.filter((o: Offer) => 
    o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.category_slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tableData = filteredOffers.map((row: Offer) => ({
    ...row,
    title_cell: (
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-sm bg-dash-surface overflow-hidden border border-dash-border shrink-0">
          {row.icon_image ? (
            <img src={row.icon_image?.replace(/^http:\/\/localhost\//, "https://api.golafly.com/")} alt="" className="size-full object-cover" />
          ) : (
            <div className="size-full flex items-center justify-center text-dash-text-dim">
              <Plus className="size-4" />
            </div>
          )}
        </div>
        <div>
          <div className="font-medium text-dash-text text-sm truncate max-w-[200px]">{row.title}</div>
        </div>
      </div>
    ),
    category_cell: (
      <span className="text-dash-text-muted capitalize">
        {row.category_slug.replace(/_/g, ' ')}
      </span>
    ),
    deadline_cell: (
      <span className="text-dash-text-muted text-sm">{row.deadline || "N/A"}</span>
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
            setSelectedOffer(row);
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
            setSelectedOffer(row);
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
            setSelectedOffer(row);
            setIsPhotoOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-gold hover:bg-dash-gold/5"
          title="Manage Photos"
        >
          <ImageIcon className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setOfferToDelete(row);
            setIsDeleteDialogOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-red hover:bg-dash-red/5"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    ),
  }));

  const formFooterAction = (
    <Button
      type="submit"
      form="offer-form"
      className="w-full h-11 bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-bold uppercase tracking-wider gap-2 shadow-lg"
      disabled={isFormSubmitting}
    >
      {isFormSubmitting ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Save className="size-4" />
      )}
      {isFormSubmitting
        ? formMode === "create"
          ? "Creating..."
          : "Saving..."
        : formMode === "create"
          ? "Create Offer"
          : "Save Changes"}
    </Button>
  );

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Offers Overview"
        textClassName=" mt-[15px] mb-[16px]"
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search offers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
        <Button 
          onClick={() => {
            setSelectedOffer(null);
            setFormMode("create");
            setIsFormOpen(true);
          }}
          variant={'custom_outline'}
          className="flex items-center"        >
          <Plus className="size-4" />
          Add Offer
        </Button>
      </div>

      <CardContent className="p-0 mt-[12px]">

      <div className="w-full">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
                    contentClassName="block"

        numberOfSkeleton={1}
        data={offers?.length ?? 0}
        emptyState={<CustomTableEmptyState headers={headers} />}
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
      {isDetailsOpen && (
        <OfferDetailsSheet
          offer={selectedOffer}
          isOpen={isDetailsOpen}
          onClose={() => {
            setIsDetailsOpen(false);
            setSelectedOffer(null);
          }}
        />
      )}

      {/* Form Sheet */}
      <BaseListSheet
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setIsFormSubmitting(false);
        }}
        headerLines={["Manage Offers", formMode === "create" ? "Add New Offer" : `Editing: ${selectedOffer?.title}`]}
        footerAction={formFooterAction}
      >
        <OfferFormSheet
          mode={formMode}
          offer={selectedOffer}
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setIsFormSubmitting(false);
          }}
          onSubmittingChange={setIsFormSubmitting}
        />
      </BaseListSheet>

      {/* Photo Management Sheet */}
      <BaseListSheet
        isOpen={isPhotoOpen}
        onClose={() => setIsPhotoOpen(false)}
        headerLines={["Manage Media", `Photos: ${selectedOffer?.title}`]}
      >
        <OfferPhotoSheet
          offer={selectedOffer}
          onClose={() => setIsPhotoOpen(false)}
        />
      </BaseListSheet>

      {/* Delete Dialog */}
      <CustomDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Offer"
        description={`Are you sure you want to delete "${offerToDelete?.title}"? This action cannot be undone.`}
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
            onClick={() => offerToDelete && deleteMutation.mutate(offerToDelete.id)}
            disabled={deleteMutation.isPending}
            className="bg-dash-red hover:bg-dash-red/90 text-white"
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete Offer"}
          </Button>
        </div>
      </CustomDialog>
    </Card>
  );
}
