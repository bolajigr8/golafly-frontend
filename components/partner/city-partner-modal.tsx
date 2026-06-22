"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CheckCircle2, Loader2, ClipboardList, Info } from "lucide-react";
import { cityPartnerSchema, CityPartnerFormData } from "@/schema/partner";
import { cn } from "@/lib/utils";

const AREAS_OF_EXPERIENCE = [
  "Football Coach",
  "Academy Owner/Staff",
  "Event Organizer",
  "Scout / Agent",
  "Sports Entrepreneur",
  "Other",
];

const LOCAL_CAPABILITIES = [
  "Access to Fields",
  "Certified Coaches",
  "Local Player Network",
];

const PLAYER_ESTIMATES = ["10-30", "30-50", "50-100", "100+"] as const;

const BEFORE_YOU_APPLY = [
  "Organize and manage local scouting camps",
  "Work with coaches and players",
  "Represent Golafly in your city",
  "Earn revenue based on camp performance",
];

const WHAT_HAPPENS_NEXT = [
  "Application Review",
  "Interviews for Shortlisted",
  "Onboarding Successful Partners",
];

interface CityPartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CityPartnerModal({ isOpen, onClose }: CityPartnerModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CityPartnerFormData>({
    resolver: zodResolver(cityPartnerSchema),
    defaultValues: {
      areasOfExperience: [],
      localCapabilities: [],
    },
  });

  const areasOfExperience = watch("areasOfExperience") || [];
  const localCapabilities = watch("localCapabilities") || [];
  const estimatedPlayers = watch("estimatedPlayers");

  function toggleCheckbox(field: "areasOfExperience" | "localCapabilities", value: string) {
    const current = field === "areasOfExperience" ? areasOfExperience : localCapabilities;
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, updated, { shouldValidate: true });
  }

  async function onSubmit(data: CityPartnerFormData) {
    try {
      const response = await fetch("/api/hubspot/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Unable to sync partner application");
      }
      setSubmitted(true);
    } catch (error) {
      console.error("City partner submit failed", error);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-[800px] rounded-lg overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at top, #17442a 0%, #0f2f1d 50%, #061910 100%)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 text-white/60 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="size-5" />
        </button>

        <div className="flex flex-col gap-8 px-6 py-14 sm:px-10">
          {/* ─── Header ─── */}
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-brand-gold-main font-medium text-[26px]">
              Apply to Become a
            </p>
            <h2 className="text-white font-extrabold text-4xl tracking-tight">
              Golafly City Partner
            </h2>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold-main/60 to-transparent my-1" />
            <p className="text-white font-semibold text-lg">
              Build Football Opportunities in Your City
            </p>
            <p className="text-white/60 text-sm">
              Join Golafly and organize Golafly Global Scouting Camps in your city.
            </p>
            <button className="mt-1 bg-gradient-to-b from-yellow-200 to-yellow-500 border-b-2 border-yellow-700 text-yellow-900 font-bold px-7 py-2.5 rounded text-[15px] shadow-lg">
              Become a City Partner
            </button>
          </div>

          {/* ─── Before You Apply ─── */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Info className="size-5 text-brand-gold-main shrink-0" />
              <h3 className="text-brand-gold-main font-semibold text-[20px]">
                Before You Apply
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-brand-gold-main/60 to-transparent" />
            </div>

            <div className="relative border border-white/5 rounded p-6 bg-black/25 shadow-inner">
              <ul className="flex flex-col gap-3">
                {BEFORE_YOU_APPLY.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-4 text-brand-gold-main shrink-0" />
                    <span className="text-white/90 text-[14px]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold-main/60 to-transparent" />

            <p className="text-brand-gold-main font-semibold text-[15px] text-center">
              Seeking experienced football professionals only!
            </p>
          </div>

          {/* ─── Application Form ─── */}
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <CheckCircle2 className="size-16 text-brand-gold-main" />
              <h3 className="text-white font-bold text-2xl">Application Submitted!</h3>
              <p className="text-white/70 text-sm max-w-sm">
                We&apos;ve received your application. Our team will review it and contact you shortly.
              </p>
              <button
                onClick={onClose}
                className="mt-4 bg-gradient-to-b from-yellow-200 to-yellow-500 border-b-2 border-yellow-700 text-yellow-900 font-bold px-6 py-2.5 rounded text-[15px] shadow-lg"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              {/* Form Section Header */}
              <div className="flex items-center gap-3">
                <ClipboardList className="size-5 text-brand-gold-main shrink-0" />
                <h3 className="text-brand-gold-main font-semibold text-[20px]">
                  Application Form
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-brand-gold-main/60 to-transparent" />
              </div>

              <div className="border border-white/8 rounded p-6 sm:p-8 bg-[rgba(4,26,15,0.4)] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.5)] flex flex-col gap-6">
                {/* ── 1. Personal Information ── */}
                <div className="flex flex-col gap-4">
                  <p className="text-white font-bold text-[16px]">1. Personal Information</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#e5f0e1] text-[13px] font-medium">Full Name</label>
                      <input
                        {...register("fullName")}
                        placeholder="Your full name"
                        className={cn(
                          "h-[38px] px-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors shadow-inner",
                          errors.fullName ? "border-red-500/60" : "border-black/40"
                        )}
                      />
                      {errors.fullName && (
                        <p className="text-red-400 text-[11px]">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#e5f0e1] text-[13px] font-medium">Email Address</label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="your@email.com"
                        className={cn(
                          "h-[38px] px-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors shadow-inner",
                          errors.email ? "border-red-500/60" : "border-black/40"
                        )}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-[11px]">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#e5f0e1] text-[13px] font-medium">Phone Number</label>
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="+1 234 567 8900"
                        className={cn(
                          "h-[38px] px-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors shadow-inner",
                          errors.phone ? "border-red-500/60" : "border-black/40"
                        )}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-[11px]">{errors.phone.message}</p>
                      )}
                    </div>

                    {/* Country */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[#e5f0e1] text-[13px] font-medium">Country</label>
                      <input
                        {...register("country")}
                        placeholder="Your country"
                        className={cn(
                          "h-[38px] px-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors shadow-inner",
                          errors.country ? "border-red-500/60" : "border-black/40"
                        )}
                      />
                      {errors.country && (
                        <p className="text-red-400 text-[11px]">{errors.country.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* ── 2. Professional Background ── */}
                <div className="flex flex-col gap-4">
                  <p className="text-white font-bold text-[16px]">2. Professional Background</p>

                  {/* Current Role */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[#e5f0e1] text-[13px] font-medium">Current Role</label>
                    <input
                      {...register("currentRole")}
                      placeholder="e.g. Football Coach, Academy Director..."
                      className={cn(
                        "h-[38px] px-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors shadow-inner",
                        errors.currentRole ? "border-red-500/60" : "border-black/40"
                      )}
                    />
                    {errors.currentRole && (
                      <p className="text-red-400 text-[11px]">{errors.currentRole.message}</p>
                    )}
                  </div>

                  {/* Areas of Experience */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[#e5f0e1] text-[13px] font-medium">Areas of Experience</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {AREAS_OF_EXPERIENCE.map((area) => {
                        const checked = areasOfExperience.includes(area);
                        return (
                          <label key={area} className="flex items-center gap-2 cursor-pointer">
                            <div
                              onClick={() => toggleCheckbox("areasOfExperience", area)}
                              className={cn(
                                "size-[14px] rounded-[2px] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-inner",
                                checked ? "bg-brand-gold-main" : "bg-[#e8e8e8]"
                              )}
                            >
                              {checked && (
                                <svg viewBox="0 0 12 12" className="size-3 fill-yellow-900">
                                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </div>
                            <span className="text-[#e5f0e1] text-[13px]">{area}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.areasOfExperience && (
                      <p className="text-red-400 text-[11px]">{errors.areasOfExperience.message}</p>
                    )}
                    {areasOfExperience.includes("Other") && (
                      <input
                        {...register("areasOfExperienceOther")}
                        placeholder="Please specify..."
                        className="mt-1 h-[26px] px-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border border-black/40 text-white text-[12px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors"
                      />
                    )}
                  </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* ── Upload CV ── */}
                <div className="flex items-center gap-5 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-brand-gold-main font-semibold text-[14px]">
                      Upload Your CV / Portfolio
                    </span>
                  </div>
                  <label className="cursor-pointer">
                    <span className="bg-gradient-to-b from-white to-[#e0e0e0] border border-[#a0a0a0] text-black text-[12px] font-medium px-3 py-1.5 rounded-[2px] cursor-pointer">
                      Choose File
                    </span>
                    <input {...register("cvFile")} type="file" className="hidden" accept=".pdf,.doc,.docx" />
                  </label>
                </div>

                <div className="h-px bg-white/5" />

                {/* ── Local Capability ── */}
                <div className="flex flex-col gap-3">
                  <p className="text-brand-gold-main font-semibold text-[14px]">Local Capability</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {LOCAL_CAPABILITIES.map((cap) => {
                      const checked = localCapabilities.includes(cap);
                      return (
                        <label key={cap} className="flex items-center gap-2 cursor-pointer">
                          <div
                            onClick={() => toggleCheckbox("localCapabilities", cap)}
                            className={cn(
                              "size-[14px] rounded-[2px] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-inner",
                              checked ? "bg-brand-gold-main" : "bg-[#e8e8e8]"
                            )}
                          >
                            {checked && (
                              <svg viewBox="0 0 12 12" className="size-3 fill-yellow-900">
                                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                          <span className="text-[#e5f0e1] text-[13px]">{cap}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.localCapabilities && (
                    <p className="text-red-400 text-[11px]">{errors.localCapabilities.message}</p>
                  )}
                </div>

                <div className="h-px bg-white/5" />

                {/* ── Event Execution Plan ── */}
                <div className="flex flex-col gap-3">
                  <p className="text-brand-gold-main font-semibold text-[14px]">Event Execution Plan</p>
                  <textarea
                    {...register("eventExecutionPlan")}
                    rows={3}
                    placeholder="How will you organize the camp?"
                    className={cn(
                      "px-3 py-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors resize-none shadow-inner",
                      errors.eventExecutionPlan ? "border-red-500/60" : "border-black/40"
                    )}
                  />
                  {errors.eventExecutionPlan && (
                    <p className="text-red-400 text-[11px]">{errors.eventExecutionPlan.message}</p>
                  )}
                </div>

                <div className="h-px bg-white/5" />

                {/* ── Estimated Players ── */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8 flex-wrap">
                  <p className="text-brand-gold-main font-semibold text-[14px] shrink-0">
                    Estimated Players for First Camp
                  </p>
                  <div className="flex gap-5 flex-wrap">
                    {PLAYER_ESTIMATES.map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer">
                        <div
                          onClick={() => setValue("estimatedPlayers", opt, { shouldValidate: true })}
                          className={cn(
                            "size-[14px] rounded-[2px] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-inner",
                            estimatedPlayers === opt ? "bg-brand-gold-main" : "bg-[#e8e8e8]"
                          )}
                        >
                          {estimatedPlayers === opt && (
                            <svg viewBox="0 0 12 12" className="size-3 fill-yellow-900">
                              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <span className="text-[#e5f0e1] text-[13px]">{opt}</span>
                      </label>
                    ))}
                  </div>
                  {errors.estimatedPlayers && (
                    <p className="text-red-400 text-[11px]">{errors.estimatedPlayers.message}</p>
                  )}
                </div>

                <div className="h-px bg-white/5" />

                {/* ── Motivation & Availability ── */}
                <div className="flex flex-col gap-3">
                  <p className="text-brand-gold-main font-semibold text-[14px]">Motivation & Availability</p>
                  <textarea
                    {...register("motivation")}
                    rows={3}
                    placeholder="Why do you want to partner with Golafly?"
                    className={cn(
                      "px-3 py-3 rounded-[3px] bg-[rgba(10,40,25,0.7)] border text-white text-[13px] placeholder:text-white/30 focus:outline-none focus:border-brand-gold-main/60 transition-colors resize-none shadow-inner",
                      errors.motivation ? "border-red-500/60" : "border-black/40"
                    )}
                  />
                  {errors.motivation && (
                    <p className="text-red-400 text-[11px]">{errors.motivation.message}</p>
                  )}
                </div>

                {/* ── Terms ── */}
                <div className="flex flex-col gap-3 pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("isPartnership")}
                      className="mt-0.5 accent-brand-gold-main"
                    />
                    <span className="text-[#e5f0e1] text-[13px]">
                      I understand this is a partnership, not employment
                    </span>
                  </label>
                  {errors.isPartnership && (
                    <p className="text-red-400 text-[11px]">{errors.isPartnership.message}</p>
                  )}

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("acceptTerms")}
                      className="mt-0.5 accent-brand-gold-main"
                    />
                    <span className="text-[#e5f0e1] text-[13px]">
                      I agree to Golafly&apos;s terms and guidelines.
                    </span>
                  </label>
                  {errors.acceptTerms && (
                    <p className="text-red-400 text-[11px]">{errors.acceptTerms.message}</p>
                  )}
                </div>

                {/* ── Submit ── */}
                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-b from-yellow-200 to-yellow-500 border-b-2 border-yellow-700 text-yellow-900 font-bold px-12 py-3.5 rounded text-[16px] shadow-lg hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* ─── Footer: What Happens Next ─── */}
          <div className="border-t border-brand-gold-main/20 pt-8 flex flex-col gap-4">
            <div className="flex items-center gap-2 justify-center">
              <div className="size-1.5 rounded-sm bg-brand-gold-main" />
              <p className="text-white font-bold text-[16px]">What Happens Next?</p>
              <div className="size-1.5 rounded-sm bg-brand-gold-main" />
            </div>
            <ul className="flex flex-col sm:flex-row gap-4 justify-center">
              {WHAT_HAPPENS_NEXT.map((item, i) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand-gold-main shrink-0" />
                  <span className="text-[#e5f0e1] text-[14px]">{item}</span>
                  {i < WHAT_HAPPENS_NEXT.length - 1 && (
                    <span className="text-white/20 hidden sm:inline">→</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
