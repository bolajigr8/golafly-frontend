"use client";

import { useState, useRef } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Image as ImageIcon,
  Loader2,
  Save,
  FileText,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { useGetProgramsAdmin, useProgramMutations } from "@/hooks/use-programs-admin";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import CustomDialog from "@/components/shared/CustomDialog";
import { type Program } from "@/services/programs";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import ProgramFormSheet from "./program-form-sheet";
import ProgramDetailsSheet from "./program-details-sheet";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";

export default function ProgramsTab() {
  const { data: programsResponse, isLoading } = useGetProgramsAdmin();
  const { deleteProgram, uploadBrochure } = useProgramMutations();
  const [searchQuery, setSearchQuery] = useState("");
  const brochureInputRef = useRef<HTMLInputElement>(null);
  const [brochureUploadTarget, setBrochureUploadTarget] = useState<number | null>(null);
  
  // Sheet states
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  
  // Dialog states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [programToDelete, setProgramToDelete] = useState<Program | null>(null);

  const headers = ["Title", "Subcategory", "Dates", "Status", "Actions"];
  
  const headerKeyMap = {
    "Title": "title_cell",
    "Subcategory": "subcategory_cell",
    "Dates": "dates_cell",
    "Status": "status_cell",
    "Actions": "actions_cell",
  };

  const programs = programsResponse?.data || [];
  const filteredPrograms = programs.filter((p: Program) => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tableData = filteredPrograms.map((row: Program) => ({
    ...row,
    title_cell: (
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-lg bg-dash-surface overflow-hidden border border-dash-border shrink-0">
          {row.gallery?.[0] ? (
            <img 
              src={row.gallery[0].replace(/^http:\/\/localhost\//, "https://api.golafly.com/")} 
              alt="" 
              className="size-full object-cover" 
            />
          ) : (
            <div className="size-full flex items-center justify-center text-dash-text-dim">
              <ImageIcon className="size-4" />
            </div>
          )}
        </div>
        <div>
          <div className="font-medium text-dash-text text-sm truncate max-w-[200px]">{row.title}</div>
          {/* <div className="text-[11px] text-dash-text-dim uppercase tracking-tighter">ID: {row.id}</div> */}
        </div>
      </div>
    ),
    subcategory_cell: (
      <div>
        <div className="text-dash-text text-sm font-medium">
          {row.program_subcategory?.name || `Sub: ${row.program_subcategory_id}`}
        </div>
        <div className="text-[10px] text-dash-text-dim uppercase tracking-wider">
          {row.program_category?.name || `Cat: ${row.program_category_id}`}
        </div>
      </div>
    ),
    dates_cell: (
      <div className="flex flex-col text-xs">
        <span className="text-dash-text-muted">{row.start_date || "N/A"}</span>
        <span className="text-dash-text-dim">to {row.end_date || "N/A"}</span>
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
            setSelectedProgram(row);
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
            if (!row.brochure_url) return;
            const brochureUrl = row.brochure_url.replace(
              /^http:\/\/localhost\//,
              "https://api.golafly.com/",
            );
            window.open(brochureUrl, "_blank", "noopener,noreferrer");
          }}
          disabled={!row.brochure_url}
          className="size-8 text-dash-text-dim hover:text-dash-gold hover:bg-dash-gold/5 disabled:opacity-40 disabled:cursor-not-allowed"
          title={row.brochure_url ? "Open Brochure" : "No brochure uploaded"}
        >
          <FileText className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setBrochureUploadTarget(row.id);
            brochureInputRef.current?.click();
          }}
          disabled={uploadBrochure.isPending && brochureUploadTarget === row.id}
          className="size-8 text-dash-text-dim hover:text-dash-gold hover:bg-dash-gold/5"
          title="Upload Brochure PDF"
        >
          {uploadBrochure.isPending && brochureUploadTarget === row.id ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedProgram(row);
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
            setProgramToDelete(row);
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
      form="program-form"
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
          ? "Create Program"
          : "Save Changes"}
    </Button>
  );

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Programs"
        textClassName=" mt-[15px] mb-[16px]"
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search programs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
        <Button 
          onClick={() => {
            setSelectedProgram(null);
            setFormMode("create");
            setIsFormOpen(true);
          }}
          variant={"custom_outline"}
        >
          <Plus className="size-4" />
          Add Program
        </Button>
      </div>

      {/* Hidden brochure upload input */}
      <input
        type="file"
        ref={brochureInputRef}
        className="hidden"
        accept="application/pdf"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file || !brochureUploadTarget) return;
          const formData = new FormData();
          formData.append("brochure", file);
          uploadBrochure.mutate({ id: brochureUploadTarget, formData });
          e.target.value = "";
        }}
      />

      <CardContent className="p-0 mt-[12px]">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          contentClassName="block"
          numberOfSkeleton={1}
          data={programs?.length ?? 0}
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
      </CardContent>

      {/* Details Sheet */}
      <ProgramDetailsSheet
        program={selectedProgram}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setSelectedProgram(null);
        }}
      />

      {/* Form Sheet */}
      <BaseListSheet
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setIsFormSubmitting(false);
        }}
        headerLines={["Manage Programs", formMode === "create" ? "Add New Programme" : `Editing: ${selectedProgram?.title}`]}
        sheetClassName="sm:max-w-3xl"
        footerAction={formFooterAction}
      >
        <ProgramFormSheet
          mode={formMode}
          program={selectedProgram}
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setIsFormSubmitting(false);
          }}
          onSubmittingChange={setIsFormSubmitting}
        />
      </BaseListSheet>

      {/* Delete Dialog */}
      <CustomDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Program"
        description={`Are you sure you want to delete "${programToDelete?.title}"? This action cannot be undone.`}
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
            onClick={() => {
              if (programToDelete) {
                deleteProgram.mutate(programToDelete.id, {
                  onSuccess: () => setIsDeleteDialogOpen(false)
                });
              }
            }}
            disabled={deleteProgram.isPending}
            className="bg-dash-red hover:bg-dash-red/90 text-white"
          >
            {deleteProgram.isPending ? "Deleting..." : "Delete Program"}
          </Button>
        </div>
      </CustomDialog>
    </Card>
  );
}
