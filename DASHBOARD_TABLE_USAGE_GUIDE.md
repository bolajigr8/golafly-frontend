# Dashboard Table Integration Guide

This guide shows how to properly integrate the refactored CustomTable, CustomTableSkeleton, and CustomTableEmptyState components with your dashboard pages (Programs Management, Offers Management, Academy Management, etc.).

## 1. Client Component Pattern

```typescript
// app/(dashboard)/program-management/client.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ReusableTab } from "@/components/shared/ReusableTab";
import { TabNav } from "@/components/tab-nav";
import ViewPrograms from "@/components/dashboard/programs/view-programs";
import ProgramForm from "@/components/dashboard/programs/program-form";

type ProgramPageType = "view" | "add";

const ProgramManagementClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get("tab") as ProgramPageType) || "view";

  const tabs = [
    { label: "View", value: "view" },
    { label: "Create", value: "add" },
  ];

  const handleTabChange = (tab: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", tab);
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center">
        <ReusableTab label="Program Management" />
        <div className="mt-4 lg:mt-0">
          <TabNav
            tabs={tabs}
            currentTab={activeTab}
            setCurrentTab={handleTabChange}
            containerClass="flex gap-6"
            buttonClass="py-2 px-0 border-b-2 border-transparent font-medium text-dash-text-muted hover:text-dash-text transition-colors"
            activeLineClass="border-b-2 border-dash-gold"
          />
        </div>
      </div>

      {activeTab === "add" && <ProgramForm />}
      {activeTab === "view" && <ViewPrograms />}
    </div>
  );
};

export default ProgramManagementClient;
```

## 2. View Component with Table & Filters

```typescript
// components/dashboard/programs/view-programs.tsx
"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import CustomTable from "@/components/shared/CustomTable";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { PaginationWithApiLinks } from "@/components/shared/PaginationFromApi";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useSearchInput } from "@/hooks/useSearchInput";
import { useGetProgramsAdmin } from "@/hooks/use-programs-admin";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Eye } from "lucide-react";
import { Edit as EditIcon } from "lucide-react";

interface Program {
  id: number;
  title: string;
  program_category: { name: string };
  price_from: string;
  status: boolean;
  created_at: string;
}

const ViewPrograms = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { searchValue, SearchComponent } = useSearchInput(400);

  const currentPage = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 10;

  const { data: response, isLoading } = useGetProgramsAdmin();
  const programs = response?.data || [];

  // Example actions
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(
    new Set()
  );

  const handleSelectRow = (id: string | number, isSelected: boolean) => {
    const newSelected = new Set(selectedRows);
    if (isSelected) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedRows(newSelected);
  };

  const handleSelectAllRows = (isSelected: boolean) => {
    if (isSelected) {
      const allIds = new Set(programs.map((p: Program) => p.id));
      setSelectedRows(allIds);
    } else {
      setSelectedRows(new Set());
    }
  };

  const tableHeaders = ["Title", "Category", "Price", "Status", "Created", "Actions"];
  const headerKeyMap = {
    Title: "title",
    Category: "program_category.name",
    Price: "price_from",
    Status: "status",
    Created: "created_at",
    Actions: "actions",
  };

  return (
    <Card className="border border-dash-border bg-dash-bg">
      <CardContent className="pt-6 space-y-4">
        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="w-full sm:w-auto">{SearchComponent}</div>
        </div>

        {/* Table */}
        <div className="mt-6">
          <FetchLoadingAndEmptyState
            isLoading={isLoading}
            numberOfSkeleton={1}
            skeleton={<CustomTableSkeleton headers={tableHeaders} rows={5} />}
            emptyState={<CustomTableEmptyState headers={tableHeaders} />}
            data={programs?.length ?? 0}
          >
            <CustomTable
              headers={tableHeaders}
              data={programs.map((program: Program) => ({
                ...program,
                status: program.status ? "Active" : "Inactive",
                created_at: new Date(program.created_at).toLocaleDateString(),
                actions: (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        router.push(
                          `/dashboard/program-management?tab=add&id=${program.id}`
                        )
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ),
              }))}
              headerKeyMap={headerKeyMap}
              enableSelection={true}
              selectedRows={selectedRows}
              onSelectRow={handleSelectRow}
              onSelectAllRows={handleSelectAllRows}
              getId={(row) => row.id}
            />
          </FetchLoadingAndEmptyState>
        </div>
      </CardContent>

      {/* Pagination */}
      <CardFooter className="border-t border-dash-border px-6 py-4">
        <PaginationWithApiLinks
          currentPage={currentPage}
          perPage={pageSize}
          totalCount={programs?.length ?? 0}
          from={0}
          to={0}
          hideShowingClassName="hidden"
          className="justify-end"
        />
      </CardFooter>
    </Card>
  );
};

export default ViewPrograms;
```

## 3. Minimal Form Sheet

```typescript
// components/dashboard/programs/program-form-sheet.tsx
"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface ProgramFormSheetProps {
  isOpen: boolean;
  mode: "create" | "edit";
  initialValues?: any;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function ProgramFormSheet({
  isOpen,
  mode,
  initialValues,
  onClose,
  onSuccess,
}: ProgramFormSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl bg-dash-bg border-dash-border">
        <SheetHeader className="border-b border-dash-border pb-4">
          <SheetTitle className="text-dash-text">
            {mode === "create" ? "Create Program" : "Edit Program"}
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Form fields here */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSuccess?.();
              onClose();
            }}
          >
            {/* Your form fields */}
            <button
              type="submit"
              className="w-full bg-dash-gold text-dash-text font-medium py-2 rounded hover:opacity-90 transition-opacity"
            >
              {mode === "create" ? "Create" : "Save"}
            </button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

## 4. Minimal Details Sheet

```typescript
// components/dashboard/programs/program-details-sheet.tsx
"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface ProgramDetailsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  programId: number | null;
}

export default function ProgramDetailsSheet({
  isOpen,
  onClose,
  programId,
}: ProgramDetailsSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl bg-dash-bg border-dash-border">
        <SheetHeader className="border-b border-dash-border pb-4">
          <SheetTitle className="text-dash-text">Program Details</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {/* Details content here */}
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

## Key Features of the Refactored Components

✅ **CustomTable**:

- Currency detection and right-alignment
- Nested object value extraction
- Row selection with checkbox
- Alternating row colors with proper dash colors
- Professional hover states

✅ **CustomTableSkeleton**:

- Matches CustomTable structure
- Multiple skeleton rows
- Proper dash color theme

✅ **CustomTableEmptyState**:

- Centered empty message
- Minimal, clean design
- Uses dash colors

✅ **Colors Used** (from globals.css):

- `bg-dash-bg` - Main background
- `bg-dash-surface` - Surface/card background
- `border-dash-border` - Borders
- `text-dash-text` - Primary text
- `text-dash-text-muted` - Secondary text
- `text-dash-text-dim` - Dim text (headers)
- `bg-dash-gold-bg` - Selection highlight
- No excessive rounded corners (minimal rounding)

## Implementation Checklist

- [ ] Update CustomTable with your data structure
- [ ] Map headers to your API response fields
- [ ] Add proper action buttons (Edit, Delete, View)
- [ ] Implement pagination if needed
- [ ] Add filters specific to your entity
- [ ] Update Form Sheet styling to match
- [ ] Update Details Sheet styling to match
- [ ] Test with real API data
- [ ] Verify dark mode colors work
