"use client";

import { useState } from "react";
import { Search, Eye, Download, Calendar, User, Mail, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { useGetAcademyEntriesAdmin } from "@/hooks/useGetAcademies";
import { format } from "date-fns";
import { type AcademyEntry } from "@/services/academy";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";

export default function AcademyEntries() {
  const { data: entriesData, isLoading } = useGetAcademyEntriesAdmin();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<AcademyEntry | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const headers = ["Applicant", "Academy", "Date", "Status", "Actions"];
  
  const headerKeyMap = {
    "Applicant": "applicant_cell",
    "Academy": "academy_cell",
    "Date": "date_cell",
    "Status": "status_cell",
    "Actions": "actions_cell",
  };

  const entries: AcademyEntry[] = entriesData?.data || [];
  const filteredEntries = entries.filter((e: AcademyEntry) => 
    e.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.academy?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tableData = filteredEntries.map((row: AcademyEntry) => ({
    ...row,
    applicant_cell: (
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-full bg-dash-gold/10 flex items-center justify-center text-dash-gold shrink-0 border border-dash-gold/20">
          <User className="size-4" />
        </div>
        <div>
          <div className="font-medium text-dash-text">{row.full_name}</div>
          <div className="text-[11px] text-dash-text-dim tracking-wider uppercase">{row.preferred_position}</div>
        </div>
      </div>
    ),
    academy_cell: (
      <div className="flex items-center gap-2 text-dash-text-muted">
        <GraduationCap className="size-3.5 text-dash-gold" />
        <span>{row.academy?.name || "N/A"}</span>
      </div>
    ),
    date_cell: (
      <div className="flex items-center gap-2 text-dash-text-dim">
        <Calendar className="size-3.5" />
        <span>{format(new Date(row.created_at), "MMM d, yyyy")}</span>
      </div>
    ),
    status_cell: (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
        row.payment_status?.toLowerCase() === "paid" 
          ? "bg-dash-green/10 text-dash-green border-dash-green/20" 
          : "bg-dash-amber/10 text-dash-amber border-dash-amber/20"
      }`}>
        {row.payment_status || "Pending"}
      </span>
    ),
    actions_cell: (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedEntry(row);
            setIsDetailsOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Eye className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-dash-text-dim hover:text-dash-gold hover:bg-dash-gold/5"
        >
          <Download className="size-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Academy Registrations"
        textClassName=" mt-[15px] mb-0"
      />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search registrations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
      </div>

      <CardContent className="p-0 mt-[12px]">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          contentClassName="block"
          numberOfSkeleton={1}
          data={entries?.length ?? 0}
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

      <BaseListSheet
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        headerLines={["Application Details", selectedEntry?.full_name || ""]}
      >
        {selectedEntry && (
          <div className="p-6 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-dash-gold">Personal Information</h3>
              <div className="space-y-3 bg-dash-bg rounded-xl p-4 border border-dash-border">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Full Name</span>
                  <span className="text-dash-text">{selectedEntry.full_name}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Email</span>
                  <span className="text-dash-text flex items-center gap-2">
                    <Mail className="size-3 text-dash-text-dim" />
                    {selectedEntry.email}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Phone</span>
                  <span className="text-dash-text">{selectedEntry.phone}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Age</span>
                  <span className="text-dash-text">{selectedEntry.age}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-dash-gold">Academy Selection</h3>
              <div className="space-y-3 bg-dash-bg rounded-xl p-4 border border-dash-border">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Academy</span>
                  <span className="text-dash-text font-medium">{selectedEntry.academy?.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Position</span>
                  <span className="text-dash-text">{selectedEntry.preferred_position}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-dash-gold">Payment Details</h3>
              <div className="space-y-3 bg-dash-bg rounded-xl p-4 border border-dash-border">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Amount</span>
                  <span className="text-dash-text font-bold">{selectedEntry.currency} {(selectedEntry.amount_minor / 100).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dash-text-muted">Status</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    selectedEntry.payment_status?.toLowerCase() === "paid" 
                      ? "bg-dash-green/10 text-dash-green border-dash-green/20" 
                      : "bg-dash-amber/10 text-dash-amber border-dash-amber/20"
                  }`}>
                    {selectedEntry.payment_status || "Pending"}
                  </span>
                </div>
                {selectedEntry.paid_at && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-dash-text-muted">Paid On</span>
                    <span className="text-dash-text">{format(new Date(selectedEntry.paid_at), "MMM d, yyyy HH:mm")}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </BaseListSheet>
    </Card>
  );
}
