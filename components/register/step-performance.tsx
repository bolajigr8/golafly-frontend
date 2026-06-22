"use client";

import { Plus, Trash2 } from "lucide-react";
import { RegField, RegSectionTitle, RegNavBar, RegDivider, RegSectionLabel } from "./registration-ui";
import type { SPerf, Achievement, HighlightVideo } from "./types";
import { ATTRIBUTES, TOTAL_STEPS } from "./types";

interface Props {
  data: SPerf;
  update: (k: keyof SPerf) => (v: string) => void;
  updateAttribute: (label: string, value: string) => void;
  updateAchievement: (i: number, k: keyof Achievement, v: string) => void;
  addAchievement: () => void;
  removeAchievement: (i: number) => void;
  updateVideo: (i: number, k: keyof HighlightVideo, v: string) => void;
  addVideo: () => void;
  removeVideo: (i: number) => void;
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
  termsAccepted: boolean;
}

// 0–10 rating slider used for attributes/physical ratings. A bounded range
// input keeps values within 0–10 (no typing past the limit).
function RatingField({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void;
}) {
  const num = value === "" ? 0 : Number(value);
  const pct = (num / 10) * 100;
  return (
    <div className="rounded-[10px] border-[0.8px] px-3 py-2.5
      border-[rgba(11,13,12,0.16)] bg-[#edeee8]
      dark:border-[rgba(245,247,243,0.12)] dark:bg-[#0b0d0c]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] text-[#3b4239] dark:text-[#a6b0a3]">{label}</span>
        <span className="text-[13px] font-bold text-[#1a1e1b] dark:text-[#f5f7f3]">
          {num}<span className="text-[#6c7668] font-normal">/10</span>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={10}
        step={1}
        value={num}
        onChange={e => onChange(e.target.value)}
        className="rating-slider w-full"
        style={{
          background: `linear-gradient(to right, #b7ff00 ${pct}%, var(--rating-track) ${pct}%)`,
        }}
        aria-label={label}
      />
    </div>
  );
}

export default function StepPerformance({
  data, update, updateAttribute,
  updateAchievement, addAchievement, removeAchievement,
  updateVideo, addVideo, removeVideo,
  step, onNext, onBack, onSubmit, submitting, termsAccepted,
}: Props) {
  return (
    <>
      <RegSectionTitle
        title="Performance & Stats"
        sub="Rate yourself and add your stats. Be honest — scouts verify these during trials, and our admin team updates them over time."
      />

      {/* Physical profile */}
      <RegSectionLabel>Physical Profile</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <RegField label="Top Speed (km/h)" value={data.topSpeed} onChange={update("topSpeed")} type="number" placeholder="e.g. 32" />
      </div>
      <p className="text-[12px] font-semibold tracking-[0.48px] mb-2.5 text-[#3b4239] dark:text-[#a6b0a3]">
        Rate yourself <span className="text-[#6c7668] font-normal">(0–10)</span>
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-2">
        <RatingField label="Strength" value={data.strength} onChange={update("strength")} />
        <RatingField label="Stamina" value={data.stamina} onChange={update("stamina")} />
        <RatingField label="Agility" value={data.agility} onChange={update("agility")} />
      </div>

      <RegDivider />

      {/* Player attributes (0–10) */}
      <RegSectionLabel>Player Attributes (0–10)</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
        {ATTRIBUTES.map(label => (
          <RatingField
            key={label}
            label={label}
            value={data.attributes[label] ?? ""}
            onChange={v => updateAttribute(label, v)}
          />
        ))}
      </div>

      <RegDivider />

      {/* Career statistics */}
      <RegSectionLabel>Career Statistics</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
        <RegField label="Season" value={data.season} onChange={update("season")} placeholder="e.g. 2024/2025" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-2">
        <RegField label="Appearances" value={data.appearances} onChange={update("appearances")} type="number" placeholder="0" />
        <RegField label="Goals" value={data.goals} onChange={update("goals")} type="number" placeholder="0" />
        <RegField label="Assists" value={data.assists} onChange={update("assists")} type="number" placeholder="0" />
        <RegField label="Clean Sheets" value={data.cleanSheets} onChange={update("cleanSheets")} type="number" placeholder="0" />
        <RegField label="Minutes Played" value={data.minutesPlayed} onChange={update("minutesPlayed")} type="number" placeholder="0" />
        <RegField label="Yellow Cards" value={data.yellowCards} onChange={update("yellowCards")} type="number" placeholder="0" />
        <RegField label="Red Cards" value={data.redCards} onChange={update("redCards")} type="number" placeholder="0" />
      </div>

      <RegDivider />

      {/* Achievements — repeatable */}
      <RegSectionLabel>Achievements</RegSectionLabel>
      <div className="space-y-3 mb-3">
        {data.achievements.map((a, i) => (
          <div key={i} className="flex items-end gap-3">
            <div className="flex-1">
              <RegField label={i === 0 ? "Title" : ""} value={a.title} onChange={v => updateAchievement(i, "title", v)} placeholder="e.g. U17 League Winner" />
            </div>
            <div className="w-28">
              <RegField label={i === 0 ? "Year" : ""} value={a.year} onChange={v => updateAchievement(i, "year", v)} type="number" placeholder="2024" />
            </div>
            <button
              type="button"
              onClick={() => removeAchievement(i)}
              className="h-[44px] w-[44px] flex items-center justify-center rounded-[12px] border-[0.8px] flex-shrink-0
                border-[rgba(11,13,12,0.16)] text-[#6c7668] hover:text-red-500 hover:border-red-300
                dark:border-[rgba(245,247,243,0.12)]"
              aria-label="Remove achievement"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addAchievement}
        className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#6dbe45] dark:text-[#b7ff00] hover:underline"
      >
        <Plus className="h-4 w-4" /> Add achievement
      </button>

      <RegDivider />

      {/* Highlight videos — repeatable */}
      <RegSectionLabel>Additional Highlight Videos</RegSectionLabel>
      <div className="space-y-3 mb-3">
        {data.videos.map((v, i) => (
          <div key={i} className="flex items-end gap-3">
            <div className="flex-1">
              <RegField label={i === 0 ? "Title" : ""} value={v.title} onChange={val => updateVideo(i, "title", val)} placeholder="e.g. Match Highlights" />
            </div>
            <div className="flex-1">
              <RegField label={i === 0 ? "URL" : ""} value={v.url} onChange={val => updateVideo(i, "url", val)} type="url" placeholder="https://youtube.com/…" />
            </div>
            <div className="w-24">
              <RegField label={i === 0 ? "Duration" : ""} value={v.duration} onChange={val => updateVideo(i, "duration", val)} placeholder="06:42" />
            </div>
            <button
              type="button"
              onClick={() => removeVideo(i)}
              className="h-[44px] w-[44px] flex items-center justify-center rounded-[12px] border-[0.8px] flex-shrink-0
                border-[rgba(11,13,12,0.16)] text-[#6c7668] hover:text-red-500 hover:border-red-300
                dark:border-[rgba(245,247,243,0.12)]"
              aria-label="Remove video"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addVideo}
        className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#6dbe45] dark:text-[#b7ff00] hover:underline"
      >
        <Plus className="h-4 w-4" /> Add video
      </button>

      <RegNavBar
        step={step} total={TOTAL_STEPS}
        onBack={onBack} onNext={onNext}
        onSubmit={onSubmit} submitting={submitting}
        termsAccepted={termsAccepted}
      />
    </>
  );
}
