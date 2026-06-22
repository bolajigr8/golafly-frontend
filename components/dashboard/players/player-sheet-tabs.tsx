"use client";

import { useState } from "react";
import PlayerDetails from "./details";
import PlayerAssessment from "./assessment";
import type { ApiPlayer } from "@/services/players";

const TABS = [
  { label: "Profile", value: "profile" },
  { label: "Assessment", value: "assessment" },
] as const;

export default function PlayerSheetTabs({ player }: { player: ApiPlayer }) {
  const [tab, setTab] = useState<"profile" | "assessment">("profile");

  return (
    <div className="flex h-full flex-col">
      {/* Underline (line) tabs */}
      <div className="relative flex w-full items-stretch border-b border-dash-border px-4 md:px-6">
        {TABS.map((t) => {
          const active = tab === t.value;
          return (
            <button
              key={t.value}
              type="button"
              onClick={() => setTab(t.value)}
              className={`relative -mb-px flex-1 bg-transparent py-3 text-center text-sm font-medium outline-none transition-colors ${
                active ? "text-dash-gold" : "text-dash-text-dim hover:text-dash-text"
              }`}
            >
              {t.label}
              {active && (
                <span className="absolute inset-x-0 -bottom-px h-[2px] bg-dash-gold" />
              )}
            </button>
          );
        })}
      </div>

      {/* Both panes stay mounted so edits/scroll persist when switching tabs */}
      <div className="min-h-0 flex-1">
        <div className={tab === "profile" ? "h-full" : "hidden"}>
          <PlayerDetails player={player} />
        </div>
        <div className={tab === "assessment" ? "h-full" : "hidden"}>
          <PlayerAssessment player={player} />
        </div>
      </div>
    </div>
  );
}
