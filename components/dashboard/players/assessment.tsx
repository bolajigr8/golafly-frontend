"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Star, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useUpdatePlayerAssessment } from "@/hooks/use-players";
import type { ApiPlayer, PlayerAssessmentPayload } from "@/services/players";

const labelClass =
  "text-dash-text-dim text-[10px] font-medium uppercase tracking-widest block mb-2";

const RECOMMENDATIONS = [
  "Strongly Recommended",
  "Recommended",
  "Average",
  "Needs Development",
  "Not Recommended",
  "Pending Review",
];

// 0–5 clickable star rating.
function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          // Clicking the only filled star clears the rating back to 0.
          onClick={() => onChange(value === i && i === 1 ? 0 : i)}
          className="transition-transform hover:scale-110"
          aria-label={`${i} star${i > 1 ? "s" : ""}`}
        >
          <Star
            className={`size-5 ${i <= value ? "text-dash-gold" : "text-dash-text-dim/40"}`}
            fill={i <= value ? "currentColor" : "none"}
          />
        </button>
      ))}
      <span className="ml-2 text-xs font-semibold text-dash-text-muted">{value}/5</span>
    </div>
  );
}

function RatingField({ label, value, onChange }: {
  label: string; value: number; onChange: (v: number) => void;
}) {
  return (
    <div>
      <span className={labelClass}>{label}</span>
      <StarInput value={value} onChange={onChange} />
    </div>
  );
}

export default function PlayerAssessment({ player }: { player: ApiPlayer }) {
  const { mutate, isPending } = useUpdatePlayerAssessment();

  const [technical, setTechnical] = useState(player.scout_technical_rating ?? 0);
  const [tactical, setTactical] = useState(player.scout_tactical_rating ?? 0);
  const [physical, setPhysical] = useState(player.scout_physical_rating ?? 0);
  const [mental, setMental] = useState(player.scout_mental_rating ?? 0);
  const [recommendation, setRecommendation] = useState(player.overall_recommendation ?? "");
  const [notes, setNotes] = useState(player.scout_notes ?? "");
  const [verified, setVerified] = useState(player.verified ?? false);

  const handleSave = () => {
    const payload: PlayerAssessmentPayload = {
      scout_technical_rating: technical,
      scout_tactical_rating: tactical,
      scout_physical_rating: physical,
      scout_mental_rating: mental,
      overall_recommendation: recommendation || undefined,
      scout_notes: notes || undefined,
      verified,
    };
    mutate(
      { id: player.id, payload },
      {
        onSuccess: () => toast.success("Assessment saved"),
        onError: () => toast.error("Could not save assessment. Please try again."),
      },
    );
  };

  return (
    <div className="flex flex-col h-full bg-dash-bg">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-8">

        <div className="rounded-xl border border-dash-border bg-dash-surface/40 p-4 text-xs text-dash-text-muted leading-relaxed">
          Scout-only assessment. These ratings and notes appear in the
          &ldquo;Scout Notes&rdquo; section of the player&rsquo;s public profile and CV.
        </div>

        {/* Ratings */}
        <div className="space-y-6">
          <h4 className={labelClass}>Performance Ratings</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <RatingField label="Technical Rating" value={technical} onChange={setTechnical} />
            <RatingField label="Tactical Rating" value={tactical} onChange={setTactical} />
            <RatingField label="Physical Rating" value={physical} onChange={setPhysical} />
            <RatingField label="Mental Rating" value={mental} onChange={setMental} />
          </div>
        </div>

        {/* Recommendation */}
        <div>
          <span className={labelClass}>Overall Recommendation</span>
          <select
            value={recommendation}
            onChange={(e) => setRecommendation(e.target.value)}
            className="w-full h-10 rounded-lg border border-dash-border bg-dash-surface px-3 text-sm text-dash-text outline-none focus:border-dash-gold/50"
          >
            <option value="">— Select —</option>
            {RECOMMENDATIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Scout notes */}
        <div>
          <span className={labelClass}>Scout Notes</span>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
            placeholder="Strengths, weaknesses, potential, recommendation rationale…"
            className="bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/40 resize-none"
          />
        </div>

        {/* Verified toggle */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => setVerified(e.target.checked)}
            className="size-4 accent-dash-gold cursor-pointer"
          />
          <span className="flex items-center gap-1.5 text-sm text-dash-text">
            <ShieldCheck className="size-4 text-dash-gold" />
            Mark as Golafly Verified Player
          </span>
        </label>
      </div>

      {/* Sticky save bar */}
      <div className="border-t border-dash-border p-4 bg-dash-bg">
        <Button
          onClick={handleSave}
          disabled={isPending}
          className="w-full bg-dash-gold text-black hover:bg-dash-gold/90 disabled:opacity-60"
        >
          {isPending ? (
            <><Loader2 className="size-4 animate-spin mr-2" /> Saving…</>
          ) : (
            "Save Assessment"
          )}
        </Button>
      </div>
    </div>
  );
}
