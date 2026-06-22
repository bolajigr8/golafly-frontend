"use client";

import { Badge } from "@/components/ui/badge";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import { 
  FileText, 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Download, 
  ExternalLink,
  ClipboardList,
  Target
} from "lucide-react";
import type { Application } from "@/services/applications";
import type { ReactNode } from "react";

interface ApplicationDetailsSheetProps {
  application: Application | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type PayloadRecord = Record<string, unknown>;

function getStatusColor(status: string) {
  switch (status) {
    case "approved":
      return "bg-dash-green/10 text-dash-green border-dash-green/20";
    case "under_review":
      return "bg-dash-blue/10 text-dash-blue border-dash-blue/20";
    case "rejected":
      return "bg-dash-red/10 text-dash-red border-dash-red/20";
    default:
      return "bg-dash-surface text-dash-text-dim border-dash-border";
  }
}

function textValue(value: unknown): string {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

function DetailRow({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: unknown;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  const display = textValue(value);
  if (!display) return null;
  return (
    <div className="flex flex-col gap-1 py-3 border-b border-dash-border last:border-0">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider font-bold text-dash-text-dim">
        {Icon && <Icon className="size-3" />}
        {label.replace(/_/g, " ")}
      </div>
      <div className="text-sm text-dash-text font-medium">{display}</div>
    </div>
  );
}

function SectionTitle({
  children,
  icon: Icon,
}: {
  children: ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex items-center gap-2 mt-6 mb-3 text-dash-gold font-semibold text-sm border-l-2 border-dash-gold pl-3">
      {Icon && <Icon className="size-4" />}
      {children}
    </div>
  );
}

export default function ApplicationDetailsSheet({
  application,
  open,
  onOpenChange,
}: ApplicationDetailsSheetProps) {
  if (!application) return null;

  const payload = application.payload as PayloadRecord;
  const fullName = textValue(payload.full_name);
  const firstName = textValue(payload.first_name);
  const lastName = textValue(payload.last_name);
  const contactName = textValue(payload.contact_name);
  const displayName =
    fullName || `${firstName} ${lastName}`.trim() || contactName || "Applicant";

  return (
    <BaseListSheet
      isOpen={open}
      onClose={() => onOpenChange(false)}
      headerLines={[
        "Application Details",
        displayName,
      ]}
      headerExtra={
        <div className="flex items-center justify-between p-4 border-b border-dash-border bg-dash-surface/30">
          <Badge className={getStatusColor(application.status)}>
            {application.status.replace(/_/g, " ")}
          </Badge>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-dash-text-dim uppercase font-bold tracking-tight">Entry for</span>
            <span className="text-xs text-dash-text font-medium truncate max-w-[200px]">
              {application.offer?.title || "Direct Application"}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-dash-text-dim uppercase font-bold tracking-tight">Submitted</span>
            <span className="text-xs text-dash-text font-medium flex items-center gap-1">
              <Calendar className="size-3" />
              {new Date(application.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              })}
            </span>
          </div>
        </div>
      }
    >
      <div className="p-6 space-y-2">
        <SectionTitle icon={User}>Primary Information</SectionTitle>
        <DetailRow label="Category" value={application.offer_category_slug} icon={ClipboardList} />
        <DetailRow label="Email" value={payload.email} icon={Mail} />
        <DetailRow label="Phone" value={payload.phone} icon={Phone} />
        <DetailRow label="Country" value={payload.country || payload.current_location_country} icon={Globe} />
        
        {/* Category Specific Fields */}
        {application.offer_category_slug === "club_offers" && (
          <>
            <SectionTitle icon={Target}>Player Profile</SectionTitle>
            <DetailRow label="Date of Birth" value={payload.date_of_birth} />
            <DetailRow label="Nationality" value={payload.nationality} />
            <DetailRow label="Position" value={payload.position} />
            <DetailRow label="Current Club" value={payload.current_club} />
            <DetailRow label="Height (cm)" value={payload.height_cm} />
            <DetailRow label="Weight (kg)" value={payload.weight_kg} />
            <DetailRow label="Preferred Foot" value={payload.preferred_foot} />
            <DetailRow label="Sport" value={payload.sport} />
            
            <SectionTitle icon={ExternalLink}>Media & Links</SectionTitle>
            {!textValue(payload.training_link) && !textValue(payload.video_highlights_url) ? (
              <p className="text-[13px] text-dash-text-dim italic py-2 pl-3">No media or links provided.</p>
            ) : (
              <>
                <DetailRow label="Transfer Market Link" value={payload.training_link} />
                <DetailRow label="Highlights URL" value={payload.video_highlights_url} />
              </>
            )}

            <SectionTitle icon={FileText}>Career Summary</SectionTitle>
            <div className="bg-dash-surface rounded-lg p-4 text-sm text-dash-text-muted leading-relaxed border border-dash-border">
              {textValue(payload.experience_summary) || "No career summary provided."}
            </div>
          </>
        )}

        {application.offer_category_slug === "sports_marketing_offers" && (
          <>
            <SectionTitle icon={Target}>Company Details</SectionTitle>
            <DetailRow label="Company Name" value={payload.company_name} />
            <DetailRow label="Contact Person" value={payload.contact_name} />
            <DetailRow label="Job Position" value={payload.position} />
            <DetailRow label="Service Interest" value={payload.service_interest} />
            <DetailRow label="Budget Range" value={payload.budget_range} />
            
            <SectionTitle icon={FileText}>Project Requirements</SectionTitle>
            <div className="bg-dash-surface rounded-lg p-4 text-sm text-dash-text-muted leading-relaxed border border-dash-border">
              {textValue(payload.project_details) || "No project details provided."}
            </div>
          </>
        )}

        {application.offer_category_slug === "football_tourism_offers" && (
          <>
            <SectionTitle icon={Target}>Experience Details</SectionTitle>
            <DetailRow label="Program Type" value={payload.experience_type} />
            <DetailRow label="Age" value={payload.age} />
            <DetailRow label="Nationality" value={payload.nationality} />
            <DetailRow label="Visa Required" value={payload.visa_required} />
          </>
        )}

        {/* General Message */}
        {(textValue(payload.message) || textValue(payload.inquiry_message)) && (
          <>
            <SectionTitle icon={FileText}>Inquiry Message</SectionTitle>
            <div className="bg-dash-surface rounded-lg p-4 text-sm text-dash-text-muted leading-relaxed border border-dash-border">
              {textValue(payload.message) || textValue(payload.inquiry_message)}
            </div>
          </>
        )}

        {/* Attachments */}
        <SectionTitle icon={Download}>Attachments</SectionTitle>
        {application.files && application.files.length > 0 ? (
          <div className="grid gap-2">
            {application.files.map((file) => (
              <a
                key={file.id}
                href={file.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-dash-border bg-dash-surface hover:border-dash-gold transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="size-4 text-dash-gold" />
                  <span className="text-xs text-dash-text font-medium truncate max-w-[200px]">
                    {file.original_name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-dash-text-dim group-hover:text-dash-gold">Download</span>
                  <Download className="size-3 text-dash-text-dim group-hover:text-dash-gold" />
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-dash-text-dim italic py-2 pl-3">No attachments uploaded.</p>
        )}

        <div className="h-10" />
      </div>
    </BaseListSheet>
  );
}
