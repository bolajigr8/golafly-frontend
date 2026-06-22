"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import PlayerRegistrationForm from "@/components/register/player-registration-form";

const DARK_HERO  = "/figma/d20d7099cb9cdd492ff0b4aae09aa7a19d1d13b8.png";
const LIGHT_HERO = "/figma/a89b9811a314ef08360a17c809e8b99df7d5b023.png";
const DARK_GRID  = "/figma/03977fbbab9778d6f45e8aa979b6439057fda928.png";
const LIGHT_GRID = "/figma/348f367cbde7e1202ddf8255755a5281e8c4d517.png";

export default function PlayerRegistrationClient() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Default to dark until mounted to avoid layout shift on dark-mode users
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <div className="bg-white dark:bg-[#050606]">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-[340px] md:h-[446px] overflow-hidden">
        {/* Background image — switches with theme */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={isDark ? DARK_HERO : LIGHT_HERO}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
        {/* Grid overlay */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={isDark ? DARK_GRID : LIGHT_GRID}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />

        {/* Hero content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 gap-0">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 px-5 py-[9px] rounded-full border mb-5
            bg-[rgba(109,190,69,0.18)] border-[rgba(109,190,69,0.26)]
            dark:bg-[rgba(183,255,0,0.08)] dark:border-[rgba(183,255,0,0.12)]">
            <span className="w-[6px] h-[6px] rounded-full bg-[#b7ff00] shadow-[0_0_8px_rgba(183,255,0,0.55)] flex-shrink-0" />
            <span className="text-[#b7ff00] font-mono text-[11px] tracking-[1.92px] whitespace-nowrap">
              Player Registration
            </span>
          </div>

          {/* Title */}
          <div
            className="font-bold leading-[1.1] text-center"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 52px)" }}
          >
            <p className="text-[#1a1e1b] dark:text-[#f5f7f3]">Build Your</p>
            <p className="text-[#b7ff00]">Football Future</p>
          </div>

          {/* Subtitle */}
          <p className="mt-4 text-sm md:text-base leading-relaxed text-center max-w-[488px]
            text-[#3b4239] dark:text-[#a6b0a3]">
            Complete your profile in 5 steps. Our team will match you with
            <br className="hidden sm:block" /> the right clubs, programmes, and opportunities.
          </p>
        </div>
      </section>

      {/* ── Registration form (progress + card) ──────────────────── */}
      <section className="pb-24">
        <PlayerRegistrationForm />
      </section>
    </div>
  );
}
