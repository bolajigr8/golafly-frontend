"use client";

import { Search, FileText, CheckCircle, AlertTriangle } from "lucide-react";

export function OfferProcess() {
  const steps = [
    {
      num: "01",
      title: "Browse Offers",
      desc: "View available trials and exclusive club offers from our partner network across Europe and beyond.",
      icon: <Search className="text-[#b4ff39]" size={32} />,
    },
    {
      num: "02",
      title: "Submit Application",
      desc: "Apply directly through our secure online form. Provide your profile, footage, and relevant documents.",
      icon: <FileText className="text-[#b4ff39]" size={32} />,
    },
    {
      num: "03",
      title: "Get Reviewed",
      desc: "Our team reviews your profile and forwards it to the partner clubs matching your position and location.",
      icon: <CheckCircle className="text-[#b4ff39]" size={32} />,
    },
  ];

  return (
    <section
      className="py-24 px-6 bg-zinc-50 dark:bg-black transition-colors duration-500"
      id="process"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16">
          <div className="flex items-center gap-2 text-[#b4ff39] text-[10px] uppercase tracking-[0.2em] font-bold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b4ff39] shadow-[0_0_8px_#b4ff39]" />
            How to Apply
          </div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-[0.95] text-zinc-950 dark:text-white">
            Three simple steps
            <br />
            to get noticed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((s) => (
            <div
              key={s.num}
              className="relative p-10 bg-white dark:bg-[#111111] border border-zinc-200 dark:border-white/10 rounded-[32px] overflow-hidden group hover:border-[#b4ff39]/50 transition-all duration-300 shadow-sm dark:shadow-none"
            >
              <div className="mb-8 p-3 w-fit rounded-2xl bg-zinc-100 dark:bg-white/[0.03] group-hover:bg-[#b4ff39]/10 transition-colors">
                {s.icon}
              </div>
              <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] mb-2">
                Step {s.num}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white tracking-tight">
                {s.title}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                {s.desc}
              </p>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#b4ff39]/5 rounded-bl-[100%] pointer-events-none group-hover:bg-[#b4ff39]/10 transition-colors" />
            </div>
          ))}
        </div>

        {/* Warning/Info Box */}
        <div className="flex items-start md:items-center gap-6 p-8 bg-white dark:bg-[#0c0c0c] border border-zinc-200 dark:border-[#b4ff39]/20 rounded-[24px] backdrop-blur-sm shadow-sm dark:shadow-none">
          <div className="p-3 bg-[#b4ff39]/10 rounded-xl">
            <AlertTriangle className="text-[#b4ff39]" size={24} />
          </div>
          <div className="flex-1">
            <strong className="text-zinc-900 dark:text-white block mb-1 uppercase tracking-wider text-[10px] font-black">
              Important Notice:
            </strong>
            <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 max-w-4xl leading-relaxed">
              All applications are screened by Golafly&apos;s Player Management
              Team before being sent to our partner clubs. We maintain strict
              quality standards to protect both players and club relationships.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
