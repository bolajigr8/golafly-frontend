"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Eye, Search } from "lucide-react";
import {
  useGetScoutingPartnerApplications,
  useUpdateScoutingPartnerApplicationStatus,
} from "@/hooks/use-programs";
import type { ScoutingPartnerApplication } from "@/services/programs";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import PartnerApplicationDetails from "@/components/dashboard/partner-applications/details";

export default function PartnerApplicationsClient() {
  const { data: applications = [], isLoading } = useGetScoutingPartnerApplications();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateScoutingPartnerApplicationStatus();

  const [selectedApp, setSelectedApp] = useState<ScoutingPartnerApplication | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleViewDetails = (app: ScoutingPartnerApplication) => {
    setSelectedApp(app);
    setIsSheetOpen(true);
  };

  const handleStatusChange = (newStatus: string) => {
    if (!selectedApp) return;
    updateStatus({ id: selectedApp.id, status: newStatus }, {
      onSuccess: () => {
        setSelectedApp(prev => prev ? { ...prev, status: newStatus } : null);
      }
    });
  };

  const headers = ["Applicant", "Country", "Role", "Applied On", "Status", "Actions"];
  const headerKeyMap = {
    "Applicant": "applicant_cell",
    "Country": "country",
    "Role": "current_role",
    "Applied On": "applied_on_cell",
    "Status": "status_cell",
    "Actions": "actions_cell",
  };

  const filteredApps = applications.filter(app => 
    app.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tableData = filteredApps.map((app) => ({
    ...app,
    applicant_cell: (
      <div className="flex flex-col">
        <span className="font-medium text-dash-text text-sm">{app.full_name}</span>
        <span className="text-xs text-dash-text-dim">{app.email}</span>
      </div>
    ),
    applied_on_cell: (
      <span className="text-dash-text-muted text-sm">
        {format(new Date(app.created_at), "MMM d, yyyy")}
      </span>
    ),
    status_cell: (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
        app.status === "accepted" ? "bg-dash-green/10 text-dash-green border-dash-green/20" :
        app.status === "rejected" ? "bg-dash-red/10 text-dash-red border-dash-red/20" :
        app.status === "pending" ? "bg-dash-gold/10 text-dash-gold border-dash-gold/20" :
        "bg-dash-surface text-dash-text-muted border-dash-border"
      }`}>
        {app.status.replace(/_/g, " ")}
      </span>
    ),
    actions_cell: (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleViewDetails(app)}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Eye className="size-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Partner Applications"
        textClassName=" mt-[15px] mb-[16px]"
      />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search applications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
      </div>

      <CardContent className="p-0 mt-[12px]">
        <div className="w-full">
          <FetchLoadingAndEmptyState
            isLoading={isLoading}
            contentClassName="block"
            numberOfSkeleton={1}
            data={applications?.length ?? 0}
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

      <BaseListSheet
        isOpen={isSheetOpen}
        onClose={() => {
          setIsSheetOpen(false);
          setSelectedApp(null);
        }}
        headerLines={["Review Partner", `Applicant: ${selectedApp?.full_name}`]}
      >
        {selectedApp && (
          <PartnerApplicationDetails
            application={selectedApp}
            isUpdating={isUpdating}
            onStatusChange={handleStatusChange}
          />
        )}
      </BaseListSheet>
    </Card>
  );
}
