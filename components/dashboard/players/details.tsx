"use client";

import React from "react";
import { format } from "date-fns";
import {
  User, Globe, MapPin, Phone, Mail, Calendar, Flag,
  Footprints, Ruler, Weight, Shield, Trophy, PlayCircle, FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ApiPlayer } from "@/services/players";

const labelClass =
  "text-dash-text-dim text-[10px] font-medium uppercase tracking-wider block mb-2";

function safeDate(value: string) {
  const d = new Date(value);
  return isNaN(d.getTime()) ? value : format(d, "MMM d, yyyy");
}


function DetailItem({
  label, value, icon: Icon,
}: {
  label: string;
  value: string | number | undefined | null;
  icon: React.ComponentType<{ className?: string }>;
}) {
  if (!value && value !== 0) return null;
  return (
    <div>
      <span className="text-dash-text-dim text-[10px] font-medium uppercase tracking-widest block mb-1.5">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <Icon className="size-3.5 text-dash-gold flex-shrink-0" />
        <p className="text-sm font-medium text-dash-text truncate">{String(value)}</p>
      </div>
    </div>
  );
}

function DocLink({ label, url }: { label: string; url?: string }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3 p-3 rounded-xl border border-dash-border bg-dash-surface hover:border-dash-gold/30 hover:bg-dash-gold/5 text-dash-text transition-all"
    >
      <FileText className="size-4 text-dash-gold flex-shrink-0" />
      <span className="text-sm font-medium truncate">{label}</span>
    </a>
  );
}

export default function PlayerDetails({ player }: { player: ApiPlayer }) {
  const fullName = `${player.first_name} ${player.last_name}`.trim();
  const hasDocs = player.profile_photo_url || player.action_photo_url ||
    player.passport_document_url || player.medical_certificate_url ||
    player.player_cv_url || player.training_club_reference_url;

  return (
    <div className="flex flex-col h-full bg-dash-bg">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-8">

        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-xl bg-dash-surface border border-dash-border flex flex-shrink-0 items-center justify-center text-dash-gold">
            <User className="size-7" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-2xl font-semibold text-dash-text mb-1 truncate">{fullName}</h3>
            <span className="text-dash-text-dim text-xs">
              {player.primary_position} · ID #{player.id}
            </span>
          </div>
        </div>

        {/* Personal */}
        <div className="space-y-4">
          <h4 className={labelClass}>Personal Information</h4>
          <div className="grid grid-cols-2 gap-y-6 gap-x-8">
            <DetailItem label="Email" value={player.email} icon={Mail} />
            <DetailItem label="Phone" value={player.phone} icon={Phone} />
            <DetailItem label="Date of Birth" value={safeDate(player.date_of_birth)} icon={Calendar} />
            <DetailItem label="Gender" value={player.gender} icon={User} />
            <DetailItem label="Nationality" value={player.nationality} icon={Flag} />
            <DetailItem label="Country" value={player.country_of_residence} icon={Globe} />
            <DetailItem label="City" value={player.city} icon={MapPin} />
            <DetailItem label="Passport No." value={player.passport_number} icon={Shield} />
            <div className="col-span-2">
              <DetailItem label="Address" value={player.address} icon={MapPin} />
            </div>
            <DetailItem label="Registered" value={safeDate(player.created_at)} icon={Calendar} />
          </div>
        </div>

        {/* Football profile */}
        <div className="space-y-4">
          <h4 className={labelClass}>Football Profile</h4>
          <div className="grid grid-cols-2 gap-y-6 gap-x-8">
            <DetailItem label="Primary Position" value={player.primary_position} icon={Trophy} />
            <DetailItem label="Secondary Position" value={player.secondary_position} icon={Trophy} />
            <DetailItem label="Preferred Foot" value={player.preferred_foot} icon={Footprints} />
            <DetailItem label="Jersey No." value={player.jersey_number} icon={Shield} />
            <DetailItem label="Height" value={player.height_cm ? `${player.height_cm} cm` : null} icon={Ruler} />
            <DetailItem label="Weight" value={player.weight_kg ? `${player.weight_kg} kg` : null} icon={Weight} />
            <DetailItem label="Current Club" value={player.current_club_academy} icon={Shield} />
            <DetailItem label="Level" value={player.current_level} icon={Trophy} />
          </div>

          {player.goals_with_golafly?.length ? (
            <div className="space-y-3 pt-2">
              <h4 className={labelClass}>Goals</h4>
              <div className="flex flex-wrap gap-2">
                {player.goals_with_golafly.map((g, i) => (
                  <Badge key={i} variant="outline" className="border-dash-border text-dash-text-muted bg-dash-surface/30">
                    {g}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}

          {player.highlight_video_url && (
            <a
              href={player.highlight_video_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl border border-dash-border bg-dash-surface hover:border-dash-gold/30 hover:bg-dash-gold/5 text-dash-text transition-all"
            >
              <PlayCircle className="size-4 text-dash-gold" />
              <span className="text-sm font-medium">View Highlight Video</span>
            </a>
          )}
        </div>

        {/* Documents */}
        {hasDocs && (
          <div className="space-y-3">
            <h4 className={labelClass}>Documents & Media</h4>
            <div className="space-y-2">
              <DocLink label="Profile Photo" url={player.profile_photo_url} />
              <DocLink label="Action Photo" url={player.action_photo_url} />
              <DocLink label="Passport / ID Scan" url={player.passport_document_url} />
              <DocLink label="Medical Certificate" url={player.medical_certificate_url} />
              <DocLink label="Player CV" url={player.player_cv_url} />
              <DocLink label="Training / Club Reference" url={player.training_club_reference_url} />
            </div>
          </div>
        )}

        {/* Emergency contact */}
        <div className="space-y-4">
          <h4 className={labelClass}>Emergency Contact</h4>
          <div className="grid grid-cols-2 gap-y-6 gap-x-8">
            <DetailItem label="Name" value={player.emergency_contact_name} icon={User} />
            <DetailItem label="Relationship" value={player.emergency_contact_relationship} icon={User} />
            <DetailItem label="Phone" value={player.emergency_contact_phone} icon={Phone} />
            <DetailItem label="Email" value={player.emergency_contact_email} icon={Mail} />
          </div>
        </div>

        {/* Notes */}
        {player.additional_notes && (
          <div className="space-y-2 pb-8">
            <h4 className={labelClass}>Additional Notes</h4>
            <div className="p-4 rounded-xl bg-dash-surface/50 border border-dash-border text-dash-text text-sm leading-relaxed whitespace-pre-wrap">
              {player.additional_notes}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
