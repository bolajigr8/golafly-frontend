"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function RegisterSuccessClient() {
  const params = useSearchParams();
  const playerId = params.get("id") || "123";

  return (
    <main className="bg-[#0c0e0a] min-h-screen relative flex flex-col items-center justify-center py-20 overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,rgba(180,255,57,0.06)_0%,transparent_60%)]" />

      <div className="container-custom px-custom relative z-10 flex flex-col items-center max-w-2xl text-center space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">

        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-[#b4ff39]/10 border border-[#b4ff39]/30 flex items-center justify-center shadow-[0_0_40px_rgba(180,255,57,0.15)]">
          <CheckCircle2 className="w-8 h-8 text-[#b4ff39]" />
        </div>

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-[#b4ff39]/8 border border-[#b4ff39]/20 rounded-full px-4 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b4ff39]" />
          <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-[#b4ff39]">
            Golafly
          </span>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-white">
            Registration <span className="text-[#b4ff39]">Submitted!</span>
          </h1>
          <p className="text-[#888] text-base leading-relaxed max-w-md mx-auto">
            Your player profile has been received. Our scouting team will review your application and be in touch within 48 hours with next steps.
          </p>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#b4ff39]/20 to-transparent" />

        {/* Card */}
        <div className="w-full border border-white/6 bg-[#141610] rounded-2xl px-8 py-10 flex flex-col items-center space-y-6 shadow-2xl">
          <h2 className="text-white text-lg font-bold text-center">
            Your application has been received!
          </h2>
          <p className="text-[#666] text-sm leading-relaxed text-center max-w-sm">
            You can view and update your player profile at any time. Our team will match you with clubs, programmes, and scouting opportunities suited to your profile.
          </p>
          <Link
            href={`/profile/player/${playerId}`}
            className="inline-flex items-center justify-center gap-2 bg-[#b4ff39] hover:bg-[#c5ff5a] text-[#0d1208] text-sm font-bold px-8 py-3.5 rounded-xl transition-all shadow-[0_4px_24px_rgba(180,255,57,0.2)]"
          >
            View My Profile
          </Link>
        </div>

        <Link href="/" className="text-sm text-[#444] hover:text-white transition-colors">
          ← Back to homepage
        </Link>

      </div>
    </main>
  );
}
