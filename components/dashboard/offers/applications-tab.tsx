"use client";

import { useState } from "react";
import { Search, ExternalLink, Download, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import { useGetApplications } from "@/hooks/use-applications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApplicationsService } from "@/services/applications";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-utils";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState"; 
import { type Application } from "@/services/applications";
import ApplicationDetailsSheet from "./application-details-sheet";
import { Card, CardContent } from "@/components/ui/card";
import { ReusableTab } from "@/components/shared/ReusableTab";

export default function ApplicationsTab() {
  const queryClient = useQueryClient();
  const { data: applicationsData, isLoading } = useGetApplications();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) => 
      ApplicationsService.updateApplicationStatus(id, status),
    onSuccess: (res) => {
      toast.success(res.message || "Application status updated");
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
    onError: (err: any) => {
      toast.error(getErrorMessage(err, "Failed to update status"));
    }
  });

  const headers = ["Candidate info", "Target Offer", "Date", "Status Update", "Actions"];
  
  const headerKeyMap = {
    "Candidate info": "candidate_cell",
    "Target Offer": "offer_cell",
    "Date": "date_cell",
    "Status Update": "status_cell",
    "Actions": "actions_cell",
  };

  const applications = applicationsData || [];
  const filteredApps = applications.filter((app: Application) => {
    const term = searchQuery.toLowerCase();
    // Search broadly through the payload
    return JSON.stringify(app.payload).toLowerCase().includes(term) ||
           app.offer?.title.toLowerCase().includes(term);
  });

  const tableData = filteredApps.map((row: Application) => {
    // Extract name and email from payload
    const payload = row.payload as Record<string, any>;
    const name = payload.full_name || `${payload.first_name || ""} ${payload.last_name || ""}`.trim() || payload.contact_name || "Unknown Candidate";
    const email = payload.email || "No Email";

    return {
      ...row,
      candidate_cell: (
        <div>
          <div className="font-medium text-dash-text text-sm">{name}</div>
          <div className="text-[11px] text-dash-text-muted mt-0.5">{email}</div>
        </div>
      ),
      offer_cell: (
        <div>
          <div className="text-sm text-dash-text font-medium truncate max-w-[200px]">{row.offer?.title || "N/A"}</div>
          <div className="text-[10px] uppercase font-bold text-dash-text-dim mt-0.5 tracking-wider">
            {row.offer_category_slug.replace(/_/g, " ")}
          </div>
        </div>
      ),
      date_cell: (
        <span className="text-dash-text-muted text-xs">
          {new Date(row.created_at).toLocaleDateString("en-GB")}
        </span>
      ),
      status_cell: (
        <select
          value={row.status}
          onChange={(e) => statusMutation.mutate({ id: row.id, status: e.target.value })}
          disabled={statusMutation.isPending}
          className="bg-dash-surface border border-dash-border rounded px-2 py-1 text-xs text-dash-text font-semibold uppercase outline-none focus:border-dash-gold disabled:opacity-50 transition-colors"
        >
          <option value="pending">Pending</option>
          <option value="under_review">Under Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      ),
      actions_cell: (
        <div className="flex items-center gap-1">
          <button 
            onClick={() => {
              setSelectedApp(row);
              setIsDetailsOpen(true);
            }}
            className="flex items-center justify-center size-8 rounded-md bg-dash-surface border border-dash-border text-dash-text-dim hover:text-dash-text hover:border-dash-border transition-all"
            title="View Details"
          >
             <Eye className="size-4" />
          </button>

          {row.files && row.files.length > 0 && (
            <div className="flex gap-1 group relative">
               <span className="text-dash-text-dim hover:text-dash-text cursor-pointer size-8 flex items-center justify-center bg-dash-surface border border-dash-border rounded-md">
                 <Download className="size-4" />
               </span>
               <div className="absolute right-0 bottom-full mb-2 bg-dash-surface border border-dash-border p-2 rounded hidden group-hover:flex flex-col gap-1 min-w-[200px] shadow-xl z-50">
                  <div className="text-[10px] font-bold text-dash-text-dim uppercase mb-1 px-1 border-b border-dash-border pb-1">Attachments</div>
                  {row.files.map((f: any) => (
                    <a 
                      key={f.id} 
                      href={f.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-[10px] text-dash-text-muted hover:text-dash-gold truncate flex items-center gap-1 p-1.5 rounded hover:bg-dash-bg transition-colors"
                    >
                       <ExternalLink className="size-3" /> {f.original_name}
                    </a>
                  ))}
               </div>
            </div>
          )}
        </div>
      ),
    };
  });

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab
        label="Applications"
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
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          contentClassName="block"
          numberOfSkeleton={1}
          data={applications.length}
          emptyState={<CustomTableEmptyState headers={headers} />}
          skeleton={<CustomTableSkeleton headers={headers} rows={4} />}
        >
          <CustomTable
            headers={headers}
            headerKeyMap={headerKeyMap}
            data={tableData}
            className={isLoading || statusMutation.isPending ? "opacity-50 pointer-events-none" : ""}
          />
        </FetchLoadingAndEmptyState>
      </CardContent>

      <ApplicationDetailsSheet 
        application={selectedApp}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
      />
    </Card>
  );
}
