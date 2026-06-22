"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Printer, Play, Send, ChevronDown } from "lucide-react";
import { type ApplicationStatus, getStatusStyle } from "@/util/status/config";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface ApplicationDetail {
  id: number;
  appId: string;
  name: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  age: number;
  country: string;
  flag: string;
  program: string;
  status: ApplicationStatus;
  position?: string;
  currentClub?: string;
  preferredFoot?: string;
  height?: string;
  mediaThumbnail?: string;
  mediaTitle?: string;
  mediaDate?: string;
  rejectionReason?: string;
  rejectionReviewer?: string;
  rejectionTime?: string;
  notes?: {
    author: string;
    time: string;
    content: string;
  }[];
  activity?: {
    title: string;
    time: string;
    actor: string;
    dotColor: string;
  }[];
}

interface ApplicationDetailSheetProps {
  application: ApplicationDetail | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/* ------------------------------------------------------------------ */
/*  Tabs                                                               */
/* ------------------------------------------------------------------ */

const tabs = ["Details", "Documents", "Notes", "Activity"] as const;
type Tab = (typeof tabs)[number];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function ApplicationDetailSheet({
  application,
  open,
  onOpenChange,
}: ApplicationDetailSheetProps) {
  const [activeTab, setActiveTab] = useState<Tab>("Details");
  const [noteText, setNoteText] = useState("");

  if (!application) return null;

  const sc = getStatusStyle(application.status);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="bg-dash-bg border-l border-dash-border w-full sm:max-w-3xl p-0 overflow-y-auto"
      >
        {/* ---- Top action icons ---- */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
          <Button
            variant="outline"
            size="sm"
            className="border-dash-border text-dash-text-muted bg-dash-surface hover:bg-dash-bg hover:text-dash-text gap-1.5"
          >
            <Mail className="size-4" />
            Email
          </Button>
          <button className="size-8 flex items-center justify-center rounded text-dash-text-dim hover:bg-dash-surface">
            <Printer className="size-4" />
          </button>
          <button
            onClick={() => onOpenChange(false)}
            className="size-8 flex items-center justify-center rounded text-dash-text-dim hover:bg-dash-surface text-lg"
          >
            ✕
          </button>
        </div>

        <SheetHeader className="p-6 pb-0">
          {/* ---- Header ---- */}
          <div className="flex items-start gap-4">
            <div className="size-14 rounded-full bg-dash-text-dim/30 overflow-hidden shrink-0 flex items-center justify-center text-dash-text-muted text-lg font-semibold">
              {application.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div className="min-w-0 flex-1">
              <SheetTitle className="text-xl font-semibold text-dash-text">
                {application.name}
              </SheetTitle>
              <SheetDescription className="text-sm text-dash-text-dim mt-0.5">
                {application.appId}
              </SheetDescription>
              <div className="text-sm text-dash-text-muted mt-1">
                {application.flag} {application.country} • {application.age}{" "}
                years old • {application.program}
              </div>

              {/* Status badge */}
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  className={`${sc.bg} ${sc.text} border-transparent gap-1.5 text-xs font-medium cursor-pointer`}
                >
                  <span className={`size-1.5 rounded-full ${sc.dot}`} />
                  {application.status}
                  <ChevronDown className="size-3 ml-0.5" />
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        {/* ---- Tabs ---- */}
        <div className="border-b border-dash-border px-6 mt-5">
          <div className="flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-dash-gold text-dash-gold"
                    : "border-transparent text-dash-text-dim hover:text-dash-text-muted"
                }`}
              >
                {tab}
                {tab === "Notes" && application.notes && (
                  <span className="ml-1 text-xs text-dash-text-dim">
                    {application.notes.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ---- Tab content ---- */}
        <div className="flex flex-1 min-h-0">
          {/* Left: main content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === "Details" && (
              <DetailsTab application={application} />
            )}
            {activeTab === "Documents" && (
              <div className="text-sm text-dash-text-dim">
                No documents uploaded yet.
              </div>
            )}
            {activeTab === "Notes" && (
              <div className="text-sm text-dash-text-dim">
                View all notes in the sidebar.
              </div>
            )}
            {activeTab === "Activity" && (
              <ActivityTimeline activities={application.activity} />
            )}
          </div>

          {/* Right sidebar */}
          <div className="w-64 border-l border-dash-border p-4 flex-col gap-5 shrink-0 overflow-y-auto max-lg:hidden lg:flex">
            {/* Status detail box */}
            {application.status === "Rejected" &&
              application.rejectionReason && (
                <div>
                  <h4 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-2">
                    Rejection Details
                  </h4>
                  <div className="bg-dash-red/5 border border-dash-red/20 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-dash-red mb-1">
                      <span className="size-3.5">⊘</span>
                      Application Rejected
                    </div>
                    <p className="text-xs text-dash-text-muted leading-relaxed">
                      &quot;{application.rejectionReason}&quot;
                    </p>
                    <p className="text-xs text-dash-text-dim mt-2">
                      — Reviewed by {application.rejectionReviewer},{" "}
                      {application.rejectionTime}
                    </p>
                  </div>
                </div>
              )}

            {application.status === "Approved" && (
              <div>
                <h4 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-2">
                  Approval Details
                </h4>
                <div className="bg-dash-green/5 border border-dash-green/20 rounded-lg p-3">
                  <div className="flex items-center gap-1.5 text-sm font-medium text-dash-green">
                    <span className="size-3.5">✓</span>
                    Application Approved
                  </div>
                </div>
              </div>
            )}

            {/* Internal notes */}
            <div>
              <h4 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-2">
                Internal Notes
              </h4>
              <div className="flex flex-col gap-2">
                {application.notes?.map((note, i) => (
                  <div key={i} className="bg-dash-surface rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="size-5 rounded-full bg-dash-text-dim/30 flex items-center justify-center text-[9px] text-dash-text-muted font-semibold">
                        {note.author[0]}
                      </div>
                      <span className="text-xs font-medium text-dash-text">
                        {note.author}
                      </span>
                    </div>
                    <p className="text-[11px] text-dash-text-dim mb-1">
                      {note.time}
                    </p>
                    <p className="text-xs text-dash-text-muted leading-relaxed">
                      {note.content}
                    </p>
                  </div>
                ))}

                {/* Add note input */}
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="text"
                    placeholder="Add a note..."
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="flex-1 h-8 px-3 rounded-md bg-dash-surface border border-dash-border text-xs text-dash-text placeholder:text-dash-text-dim focus:outline-none focus:ring-1 focus:ring-dash-gold/40"
                  />
                  <button className="size-8 flex items-center justify-center rounded bg-dash-surface border border-dash-border text-dash-text-dim hover:text-dash-gold hover:bg-dash-bg">
                    <Send className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Activity */}
            {application.activity && application.activity.length > 0 && (
              <div>
                <h4 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-2">
                  Activity
                </h4>
                <ActivityTimeline activities={application.activity} />
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ */
/*  Details tab                                                        */
/* ------------------------------------------------------------------ */

function DetailsTab({ application }: { application: ApplicationDetail }) {
  return (
    <div className="flex flex-col gap-8">
      {/* Personal information */}
      <section>
        <h3 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-4">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
          <Field label="Full Name" value={application.fullName} />
          <Field label="Email Address" value={application.email} />
          <Field label="Phone Number" value={application.phone} />
          <Field label="Current Location" value={application.location} />
        </div>
        <div className="border-b border-dash-border mt-6" />
      </section>

      {/* Football profile */}
      <section>
        <h3 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-4">
          Football Profile
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
          <Field label="Position" value={application.position} />
          <Field label="Current Club" value={application.currentClub} />
          <Field label="Preferred Foot" value={application.preferredFoot} />
          <Field label="Height" value={application.height} />
        </div>
        <div className="border-b border-dash-border mt-6" />
      </section>

      {/* Submission media */}
      {application.mediaThumbnail && (
        <section>
          <h3 className="text-[11px] font-bold text-dash-text-dim uppercase tracking-wider mb-4">
            Submission Media
          </h3>
          <div className="max-w-xs">
            <div className="relative rounded-lg overflow-hidden bg-dash-surface aspect-video flex items-center justify-center cursor-pointer group">
              <div className="absolute inset-0 bg-dash-text-dim/20" />
              <div className="size-10 rounded-full bg-dash-bg/70 flex items-center justify-center z-10 group-hover:bg-dash-bg/90 transition-colors">
                <Play className="size-4 text-dash-text ml-0.5" />
              </div>
            </div>
            <p className="text-sm text-dash-text mt-2">
              {application.mediaTitle}
            </p>
            <p className="text-xs text-dash-text-dim">
              {application.mediaDate}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared sub-components                                              */
/* ------------------------------------------------------------------ */

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-xs text-dash-text-dim mb-1">{label}</p>
      <p className="text-sm text-dash-text">{value || "—"}</p>
    </div>
  );
}

function ActivityTimeline({
  activities,
}: {
  activities?: ApplicationDetail["activity"];
}) {
  if (!activities || activities.length === 0) {
    return <p className="text-sm text-dash-text-dim">No activity yet.</p>;
  }

  return (
    <div className="relative pl-4">
      {/* Vertical line */}
      <div className="absolute left-1.5 top-1.5 bottom-1.5 w-px bg-dash-border" />

      <div className="flex flex-col gap-4">
        {activities.map((act, i) => (
          <div key={i} className="relative flex gap-3">
            <div
              className={`absolute -left-4 top-1.5 size-3 rounded-full ${act.dotColor} ring-2 ring-dash-bg`}
            />
            <div className="min-w-0">
              <p className="text-sm text-dash-text font-medium">{act.title}</p>
              <p className="text-xs text-dash-text-dim">
                {act.time} • {act.actor}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
