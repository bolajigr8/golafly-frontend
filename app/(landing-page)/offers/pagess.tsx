"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronDown,
  Check,
  Search,
  FileText,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

/**
 * ProfessionalOpportunitiesPage Component
 *
 * Ported from the Golafly landing page HTML/Babel source.
 * Includes scroll handling, toast notifications, and modular sub-sections.
 */
export default function ProfessionalOpportunitiesPage() {
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Handle scroll effect for navigation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle toast notifications
  const fireToast = (msg: string) => {
    setToast(msg);
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#6A0DAD]/30">
      <main>
        <LPOffersHero
          onApply={() =>
            fireToast("Application started — complete your profile to proceed.")
          }
        />
        <LPOffersProcess
          onApply={() =>
            fireToast("Profile submitted — our team reviews within 48h.")
          }
        />
        <LPOffersCta
          onApply={() =>
            fireToast(
              "Registration complete — check your email for next steps.",
            )
          }
        />
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 cursor-pointer"
          onClick={() => setToast(null)}
        >
          <span className="w-2 h-2 rounded-full bg-[#6A0DAD] animate-pulse" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}
    </div>
  );
}

// --- Sub-Components ---

function LPOffersHero({ onApply }: { onApply: () => void }) {
  return (
    <section
      className="relative overflow-hidden min-h-[70vh] flex items-center pt-[140px] pb-20"
      id="top"
    >
      {/* Background Effects */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(106, 13, 173, 0.15) 0%, transparent 60%), linear-gradient(to bottom, #050505, #0a0a0a)",
        }}
      />
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6A0DAD] animate-pulse" />
              Professional Opportunities
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6A0DAD] animate-pulse" />
              Club Trials
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Professional Opportunities
            <br />&{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-purple-400">
              Club Offers
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            Explore exclusive trials and contract offers from top clubs. Apply
            through Golafly to be considered by our management team.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              className="flex items-center gap-2 bg-[#6A0DAD] hover:bg-[#5a0bb5] text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 active:scale-95"
              onClick={onApply}
            >
              Start Application <ArrowRight size={18} />
            </button>
            <a
              href="#process"
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-2xl font-bold transition-all"
            >
              How It Works <ChevronDown size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function LPOffersProcess({ onApply }: { onApply: () => void }) {
  const steps = [
    {
      num: "01",
      title: "Browse Offers",
      desc: "View available trials and exclusive club offers from our partner network across Europe and beyond.",
      icon: <Search className="text-[#6A0DAD]" size={32} />,
    },
    {
      num: "02",
      title: "Submit Application",
      desc: "Apply directly through our secure online form. Provide your profile, footage, and relevant documents.",
      icon: <FileText className="text-[#6A0DAD]" size={32} />,
    },
    {
      num: "03",
      title: "Get Reviewed",
      desc: "Our team reviews your profile and forwards it to the partner clubs matching your position and location.",
      icon: <CheckCircle className="text-[#6A0DAD]" size={32} />,
    },
  ];

  return (
    <section className="py-24 px-6" id="process">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16">
          <div className="flex items-center gap-2 text-[#6A0DAD] text-[10px] uppercase tracking-[0.2em] font-bold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#6A0DAD]" />
            How to Apply
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Three simple steps
            <br />
            to get noticed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((s) => (
            <div
              key={s.num}
              className="relative p-10 bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-[#6A0DAD]/50 transition-colors"
            >
              <div className="mb-8">{s.icon}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
                Step {s.num}
              </div>
              <h3 className="text-xl font-bold mb-4">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#6A0DAD]/5 rounded-bl-[100%] pointer-events-none group-hover:bg-[#6A0DAD]/10 transition-colors" />
            </div>
          ))}
        </div>

        {/* Warning/Info Box */}
        <div className="flex items-start md:items-center gap-6 p-8 bg-white/5 border border-[#6A0DAD]/20 rounded-2xl">
          <div className="p-3 bg-amber-500/10 rounded-xl">
            <AlertTriangle className="text-amber-500" size={24} />
          </div>
          <p className="text-sm text-slate-400 max-w-4xl leading-relaxed">
            <strong className="text-white block mb-1">Important Notice:</strong>
            All applications are screened by Golafly's Player Management Team
            before being sent to our partner clubs. We maintain strict quality
            standards to protect both players and club relationships.
          </p>
        </div>
      </div>
    </section>
  );
}

function LPOffersCta({ onApply }: { onApply: () => void }) {
  return (
    <section
      className="py-24 px-6 bg-gradient-to-b from-transparent to-[#0a0a0a]"
      id="apply"
    >
      <div className="container mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 text-[#6A0DAD] text-[10px] uppercase tracking-[0.2em] font-bold mb-6">
          <span className="w-2 h-2 rounded-full bg-[#6A0DAD]" />
          Get Started
        </div>

        <h2 className="text-5xl md:text-6xl font-bold mb-8">
          Ready to take
          <br />
          the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-purple-400">
            next step?
          </span>
        </h2>

        <p className="text-lg text-slate-400 mb-12 max-w-xl mx-auto">
          Create your profile and let our team find the right opportunity for
          you.
        </p>

        <button
          className="inline-flex items-center gap-2 bg-[#6A0DAD] hover:bg-[#5a0bb5] text-white px-10 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-[#6A0DAD]/20 mb-12"
          onClick={onApply}
        >
          Apply Now <ArrowRight size={20} />
        </button>

        <div className="flex flex-wrap justify-center gap-8 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
          <span className="flex items-center gap-2">
            <Check size={14} className="text-[#6A0DAD]" /> No commitment
            required
          </span>
          <span className="flex items-center gap-2">
            <Check size={14} className="text-[#6A0DAD]" /> Direct club
            connections
          </span>
          <span className="flex items-center gap-2">
            <Check size={14} className="text-[#6A0DAD]" /> Professional
            representation
          </span>
        </div>
      </div>
    </section>
  );
}

// --- Placeholder Components for missing UI Kit imports ---
function LPNav({ scrolled }: { scrolled: boolean }) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${scrolled ? "bg-[#050505]/80 backdrop-blur-lg border-b border-white/5" : "bg-transparent"}`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-black tracking-tighter">GOLAFLY</div>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
          <a href="#" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#process" className="hover:text-white transition-colors">
            Process
          </a>
          <a href="#apply" className="hover:text-white transition-colors">
            Apply
          </a>
        </div>
      </div>
    </nav>
  );
}

function LPFooter() {
  return (
    <footer className="py-12 border-t border-white/5 text-center">
      <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
        &copy; 2026 Golafly Player Management. All Rights Reserved.
      </p>
    </footer>
  );
}
