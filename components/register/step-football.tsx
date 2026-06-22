"use client";

import { Check } from "lucide-react";
import { RegField, RegSelectField, RegSectionTitle, RegNavBar } from "./registration-ui";
import type { S2, Errors } from "./types";
import { POSITIONS, LEVELS, GOALS, PLAYER_STATUSES, CLUB_TYPES, TOTAL_STEPS } from "./types";

interface Props {
  data: S2;
  update: (k: keyof S2) => (v: string) => void;
  toggleGoal: (g: string) => void;
  setLevel: (l: string) => void;
  errors: Errors;
  clearError: (k: string) => void;
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
  termsAccepted: boolean;
}

export default function StepFootball({
  data, update, toggleGoal, setLevel, errors, clearError,
  step, onNext, onBack, onSubmit, submitting, termsAccepted,
}: Props) {
  return (
    <>
      <RegSectionTitle
        title="Football Profile"
        sub="Tell us about your playing experience and ambitions."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <RegSelectField label="Primary Position" value={data.primaryPosition} onChange={update("primaryPosition")} options={POSITIONS} required error={errors.primaryPosition} />
        <RegSelectField label="Secondary Position" value={data.secondaryPosition} onChange={update("secondaryPosition")} options={POSITIONS} />
        <RegSelectField label="Preferred Foot" value={data.preferredFoot} onChange={update("preferredFoot")} options={["Right", "Left", "Both"]} required error={errors.preferredFoot} />
        <RegField label="Jersey Number" value={data.jerseyNumber} onChange={update("jerseyNumber")} type="number" placeholder="e.g. 9" />
        <RegField label="Height (cm)" value={data.height} onChange={update("height")} type="number" placeholder="e.g. 180" required error={errors.height} />
        <RegField label="Weight (kg)" value={data.weight} onChange={update("weight")} type="number" placeholder="e.g. 72" />
        <RegSelectField label="Player Status" value={data.playerStatus} onChange={update("playerStatus")} options={PLAYER_STATUSES} />
        <RegField label="Current Club / Academy" value={data.currentClub} onChange={update("currentClub")} placeholder="FC Barcelona U19 / Free Agent" />
      </div>

      {/* Current Level — pill toggle buttons */}
      <div className="mt-6">
        <p className="text-[12px] font-semibold tracking-[0.48px] mb-3
          text-[#3b4239] dark:text-[#a6b0a3]">
          Current Level <span className="text-[#b7ff00]">*</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map(l => (
            <button
              key={l}
              type="button"
              onClick={() => { setLevel(l); clearError("level"); }}
              className={`px-4 py-[7px] rounded-full text-[13px] font-semibold border-[0.8px] transition-all duration-200 ${
                data.level === l
                  ? "border-[#b7ff00] bg-[rgba(183,255,0,0.12)] text-[#282d29] dark:text-[#f5f7f3] shadow-[0_0_8px_rgba(183,255,0,0.25)]"
                  : "border-[rgba(11,13,12,0.16)] bg-[#edeee8] text-[#282d29] hover:border-[rgba(11,13,12,0.3)] dark:border-[rgba(245,247,243,0.12)] dark:bg-[#0b0d0c] dark:text-[#a6b0a3]"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        {errors.level && <p className="text-red-500 text-xs mt-2">{errors.level}</p>}
      </div>

      {/* Goals with Golafly — checkbox items */}
      <div className="mt-6">
        <p className="text-[12px] font-semibold tracking-[0.48px] mb-3
          text-[#3b4239] dark:text-[#a6b0a3]">
          Goals with Golafly
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {GOALS.map(g => (
            <div
              key={g}
              onClick={() => toggleGoal(g)}
              className={`flex items-center gap-3 px-4 py-3 rounded-[12px] border-[0.8px] cursor-pointer transition-all duration-200 select-none ${
                data.goals.includes(g)
                  ? "border-[#b7ff00] bg-[rgba(183,255,0,0.08)] text-[#282d29] dark:text-[#f5f7f3]"
                  : "border-[rgba(11,13,12,0.16)] bg-[#edeee8] text-[#282d29] dark:border-[rgba(245,247,243,0.12)] dark:bg-[#0b0d0c] dark:text-[#a6b0a3]"
              }`}
            >
              <div
                className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  data.goals.includes(g) ? "border-[#b7ff00] bg-[#b7ff00]" : "border-[rgba(11,13,12,0.28)] dark:border-[rgba(245,247,243,0.2)]"
                }`}
              >
                {data.goals.includes(g) && (
                  <Check className="w-2.5 h-2.5 text-[#1a1e1b]" strokeWidth={3} />
                )}
              </div>
              <span className="text-[13px]">{g}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Highlight video */}
      <div className="mt-5">
        <RegField
          label="Highlight Video (YouTube / Vimeo)"
          value={data.highlightVideo}
          onChange={update("highlightVideo")}
          type="url"
          placeholder="https://youtube.com/…"
        />
        <p className="text-[13px] text-[#6c7668] mt-2">Link to your best 2–3 minute highlight reel</p>
      </div>

      {/* Placement preferences */}
      <div className="mt-6">
        <p className="text-[12px] font-semibold tracking-[0.48px] mb-3
          text-[#3b4239] dark:text-[#a6b0a3]">
          Placement Preferences
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <RegField label="Preferred Country" value={data.preferredCountry} onChange={update("preferredCountry")} placeholder="e.g. Spain, England" />
          <RegField label="Preferred League" value={data.preferredLeague} onChange={update("preferredLeague")} placeholder="e.g. La Liga, Premier League" />
          <RegSelectField label="Preferred Club Type" value={data.preferredClubType} onChange={update("preferredClubType")} options={CLUB_TYPES} />
          <RegField label="Career Level Goal" value={data.careerLevelGoal} onChange={update("careerLevelGoal")} placeholder="e.g. Professional Player" />
        </div>
      </div>

      <RegNavBar step={step} total={TOTAL_STEPS} onBack={onBack} onNext={onNext} onSubmit={onSubmit} submitting={submitting} termsAccepted={termsAccepted} />
    </>
  );
}
