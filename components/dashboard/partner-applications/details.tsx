"use client";

import React from "react";
import { format } from "date-fns";
import { FileText, CheckCircle, XCircle, Globe, Briefcase, Calendar, Phone, Mail, User } from "lucide-react";
import type { ScoutingPartnerApplication } from "@/services/programs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const labelClass =
  "text-dash-text-dim text-[10px] font-medium uppercase tracking-wider block mb-2";

export default function PartnerApplicationDetails({
  application,
  isUpdating,
  onStatusChange,
}: {
  application: ScoutingPartnerApplication;
  isUpdating: boolean;
  onStatusChange: (status: string) => void;
}) {
  return (
    <div className="flex flex-col h-full bg-dash-bg">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-8">
        {/* Header section similar to ProgramDetailsSheet/OfferDetailsSheet */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-xl bg-dash-surface border border-dash-border flex flex-shrink-0 items-center justify-center text-dash-gold overflow-hidden">
                <User className="size-7" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-dash-text mb-1">
                  {application.full_name}
                </h3>
                <span className="text-dash-text-dim text-xs">
                  Applicant Profile
                </span>
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${
                application.status === "accepted" ? "bg-dash-green/10 text-dash-green border-dash-green/20" :
                application.status === "rejected" ? "bg-dash-red/10 text-dash-red border-dash-red/20" :
                "bg-dash-gold/10 text-dash-gold border-dash-gold/20"
              }`}
            >
              {application.status.replace(/_/g, " ")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-y-6 gap-x-8">
            <DetailItem label="Country" value={application.country} icon={Globe} />
            <DetailItem label="Current Role" value={application.current_role} icon={Briefcase} />
            <DetailItem label="Applied On" value={format(new Date(application.created_at), "MMM d, yyyy")} icon={Calendar} />
            <DetailItem label="Email" value={application.email} icon={Mail} />
            <DetailItem label="Phone" value={application.phone} icon={Phone} />
            <DetailItem label="Est. Players" value={application.estimated_players || "N/A"} icon={User} />
          </div>
        </div>

        {/* Status Update Section */}
        <div className="p-4 rounded-xl bg-dash-surface border border-dash-border space-y-4">
          <h4 className={labelClass}>Management Action</h4>
          <div className="flex items-center gap-4">
            <Select
              value={application.status}
              onValueChange={onStatusChange}
              disabled={isUpdating}
            >
              <SelectTrigger className="flex-1 bg-dash-bg border-dash-border text-dash-text h-11">
                <SelectValue placeholder="Update Status" />
              </SelectTrigger>
              <SelectContent className="bg-dash-surface border-dash-border text-dash-text">
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="under_review">Under Review</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="withdrawn">Withdrawn</SelectItem>
              </SelectContent>
            </Select>
            {isUpdating && <Loader2 className="h-5 w-5 animate-spin text-dash-gold" />}
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-6">
          <SectionGridItem label="Motivation" content={application.motivation} />
          <SectionGridItem label="Execution Plan" content={application.execution_plan} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <BadgeSection label="Experience Areas" items={application.areas_of_experience} />
            <BadgeSection label="Local Resources" items={application.local_resources} />
          </div>
        </div>

        {/* Documents */}
        <div className="space-y-3 pb-4">
          <h4 className={labelClass}>Documents & Attachments</h4>
          {application.file_urls && application.file_urls.length > 0 ? (
            <div className="space-y-2">
              {application.file_urls.map((url, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl border border-dash-border bg-dash-surface hover:border-dash-gold/30 hover:bg-dash-gold/5 text-dash-text transition-all group"
                >
                  <FileText className="size-4 text-dash-gold" />
                  <span className="text-sm font-medium">View Portfolio / CV {i + 1}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-dash-text-dim italic">No files attached.</p>
          )}
        </div>

        {/* Compliance */}
        <div className="pt-6 border-t border-dash-border space-y-3 pb-8">
          <ComplianceItem label="Acknowledged Partnership Structure" checked={application.partnership_acknowledged} />
          <ComplianceItem label="Accepted Terms & Conditions" checked={application.terms_accepted} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value, icon: Icon }: { label: string; value: string; icon: any }) {
  return (
    <div>
      <span className="text-dash-text-dim text-[10px] font-medium uppercase tracking-widest block mb-1.5">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <Icon className="size-3.5 text-dash-gold" />
        <p className="text-sm font-medium text-dash-text truncate">{value}</p>
      </div>
    </div>
  );
}

function SectionGridItem({ label, content }: { label: string; content?: string }) {
  if (!content) return null;
  return (
    <div className="space-y-2">
      <h4 className={labelClass}>{label}</h4>
      <div className="p-4 rounded-xl bg-dash-surface/50 border border-dash-border text-dash-text text-sm leading-relaxed whitespace-pre-wrap">
        {content}
      </div>
    </div>
  );
}

function BadgeSection({ label, items }: { label: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="space-y-3">
      <h4 className={labelClass}>{label}</h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <Badge key={i} variant="outline" className="border-dash-border text-dash-text-muted bg-dash-surface/30">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function ComplianceItem({ label, checked }: { label: string; checked: boolean }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      {checked ? (
        <CheckCircle className="size-4 text-dash-green" />
      ) : (
        <XCircle className="size-4 text-dash-red" />
      )}
      <span className="text-dash-text-muted">{label}</span>
    </div>
  );
}
