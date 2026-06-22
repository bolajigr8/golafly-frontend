"use client";

import { Check } from "lucide-react";
import { STEPS } from "./types";

// ─── RegProgress ──────────────────────────────────────────────────────────────
// Matches Figma exactly:
//   • Completed node  → #b7ff00 fill + checkmark
//   • Active node     → rgba(183,255,0,0.08) bg / #b7ff00 border + glow / #b7ff00 number
//   • Inactive node   → dark: #050606 bg / rgba(245,247,243,0.12) border / #6c7668 text
//                        light: #f4f5f0 bg / rgba(11,13,12,0.16) border / #6c7668 text
//   • Connector done  → #b7ff00
//   • Connector undone→ dark: rgba(245,247,243,0.06)  light: rgba(11,13,12,0.08)
//   • Step label done  dark: #d9ded6  light: #282d29
//   • Step label active → #b7ff00
//   • Step label inactive → #6c7668

export function RegProgress({ step }: { step: number }) {
  return (
    <div className="max-w-[740px] mx-auto px-6 pt-10 pb-0">
      <div className="flex items-start px-6">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const done = step > n;
          const active = step === n;

          return (
            <div key={label} className="flex-1 flex flex-col items-center relative">
              {/* Connector line — positioned at circle centre */}
              {i < STEPS.length - 1 && (
                <div
                  className="absolute top-[17px] left-1/2 w-full h-[2px] z-0"
                  style={{
                    background: done
                      ? "#b7ff00"
                      : undefined,
                  }}
                >
                  {!done && (
                    <div
                      className="absolute inset-0
                        bg-[rgba(11,13,12,0.08)]
                        dark:bg-[rgba(245,247,243,0.06)]"
                    />
                  )}
                  {done && <div className="absolute inset-0 bg-[#b7ff00]" />}
                </div>
              )}

              {/* Step node */}
              <div
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                  ${done
                    ? "bg-[#b7ff00] border-[1.6px] border-[#b7ff00]"
                    : active
                    ? "border-[1.6px] border-[#b7ff00] bg-[rgba(183,255,0,0.08)] shadow-[0_0_6px_rgba(183,255,0,0.35)]"
                    : "border-[1.6px] bg-[#f4f5f0] border-[rgba(11,13,12,0.16)] dark:bg-[#050606] dark:border-[rgba(245,247,243,0.12)]"
                  }`}
              >
                {done ? (
                  <Check className="w-3.5 h-3.5 text-black" strokeWidth={2.5} />
                ) : (
                  <span
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className={active
                      ? "text-[#b7ff00] text-[12px]"
                      : "text-[#6c7668] text-[12px]"}
                  >
                    {n}
                  </span>
                )}
              </div>

              {/* Step label */}
              <span
                className="mt-2 text-[13px] font-semibold tracking-[0.96px] text-center transition-colors duration-300"
                style={{
                  color: active
                    ? "#b7ff00"
                    : undefined,
                }}
              >
                {active ? (
                  <span className="text-[#b7ff00]">{label}</span>
                ) : done ? (
                  <span className="text-[#282d29] dark:text-[#d9ded6]">{label}</span>
                ) : (
                  <span className="text-[#6c7668]">{label}</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── RegNavBar ────────────────────────────────────────────────────────────────
// Matches Figma nav row at bottom of card:
//   Back: border only, no fill | Step X of 4 centered | Continue/Submit: #b7ff00
//   Light: continue text = white  |  Dark: continue text = black

export function RegNavBar({
  step, total, onBack, onNext, onSubmit, submitting, termsAccepted,
}: {
  step: number;
  total: number;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
  submitting: boolean;
  termsAccepted: boolean;
}) {
  const isLast = step === total;
  return (
    <div className="flex items-center justify-between mt-8 h-[42px]">
      {/* Back button */}
      {step > 1 ? (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 px-6 h-[42px] rounded-[12px] border-[0.8px] text-sm font-semibold transition-all
            border-[rgba(11,13,12,0.16)] text-[#3b4239] hover:bg-[rgba(11,13,12,0.04)]
            dark:border-[rgba(245,247,243,0.12)] dark:text-[#a6b0a3] dark:hover:bg-[rgba(245,247,243,0.04)]"
        >
          {/* ← arrow SVG */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>
      ) : (
        <span />
      )}

      {/* Step counter */}
      <span className="font-mono text-[12px] text-[#6c7668]">
        Step {step} of {total}
      </span>

      {/* Continue / Submit */}
      {isLast ? (
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting || !termsAccepted}
          className="flex items-center gap-2 px-7 h-[42px] bg-[#b7ff00] rounded-[12px] text-sm font-bold transition-all
            disabled:opacity-40 shadow-[0_0_6px_rgba(183,255,0,0.35)]
            text-black dark:text-black
            hover:brightness-105"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {submitting ? "Submitting…" : "Submit Registration"}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-7 h-[42px] bg-[#b7ff00] rounded-[12px] text-sm font-bold transition-all
            shadow-[0_0_6px_rgba(183,255,0,0.35)] hover:brightness-105
            text-black dark:text-black"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Continue
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
    </div>
  );
}

// ─── RegField ─────────────────────────────────────────────────────────────────
// Dark: bg-[#0b0d0c] border-[rgba(245,247,243,0.12)] text-[#f5f7f3]
// Light: bg-[#edeee8] border-[rgba(11,13,12,0.16)] text-[#1a1e1b]

export function RegField({
  label, value, onChange, type = "text", placeholder = "", required, error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-[9px]">
      <label className="text-[12px] font-semibold tracking-[0.48px]
        text-[#3b4239] dark:text-[#a6b0a3]">
        {label}
        {required && <span className="text-[#b7ff00] ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-[44px] rounded-[12px] border-[0.8px] px-4 text-[14px] outline-none transition-all
          bg-[#edeee8] border-[rgba(11,13,12,0.16)] text-[#1a1e1b] placeholder:text-[#757575]
          dark:bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.12)] dark:text-[#f5f7f3]
          focus:border-[#b7ff00] focus:ring-2 focus:ring-[#b7ff00]/20"
      />
      {error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
}

// ─── RegSelectField ───────────────────────────────────────────────────────────

export function RegSelectField({
  label, value, onChange, options, required, error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  required?: boolean;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-[9px]">
      <label className="text-[12px] font-semibold tracking-[0.48px]
        text-[#3b4239] dark:text-[#a6b0a3]">
        {label}
        {required && <span className="text-[#b7ff00] ml-0.5">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full h-[44px] rounded-[12px] border-[0.8px] px-4 pr-10 text-[14px] outline-none appearance-none transition-all
            bg-[#edeee8] border-[rgba(11,13,12,0.16)]
            dark:bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.12)]
            focus:border-[#b7ff00] focus:ring-2 focus:ring-[#b7ff00]/20
            ${value ? "text-[#1a1e1b] dark:text-[#f5f7f3]" : "text-[#757575]"}`}
        >
          <option value="">Select</option>
          {options.map(o => (
            <option key={o} value={o} className="text-[#1a1e1b] dark:text-[#f5f7f3] bg-[#edeee8] dark:bg-[#0b0d0c]">
              {o}
            </option>
          ))}
        </select>
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#6c7668]"
          viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </div>
      {error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
}

// ─── RegSectionTitle ──────────────────────────────────────────────────────────

export function RegSectionTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-7">
      <h2
        className="text-[16px] font-bold mb-[13px]
          text-[#1a1e1b] dark:text-[#f5f7f3]"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>
      <p className="text-[13px] text-[#6c7668]">{sub}</p>
    </div>
  );
}

// ─── RegDivider ───────────────────────────────────────────────────────────────

export function RegDivider() {
  return (
    <div className="my-6 border-t-[0.8px]
      border-[rgba(11,13,12,0.08)]
      dark:border-[rgba(245,247,243,0.06)]"
    />
  );
}

// ─── RegSectionLabel ──────────────────────────────────────────────────────────
// Used for "Photos", "Official Documents" section headings inside the card

export function RegSectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] font-bold tracking-[0.52px] mb-4
      text-[#1a1e1b] dark:text-[#f5f7f3]">
      {children}
    </p>
  );
}

// ─── RegUploadZone ────────────────────────────────────────────────────────────
// Dashed upload box matching Figma exactly

export function RegUploadZone({
  label, accept, hint, required,
}: {
  label: string;
  accept?: string;
  hint: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[12px] font-semibold tracking-[0.48px]
        text-[#3b4239] dark:text-[#a6b0a3]">
        {label}
        {required && <span className="text-[#b7ff00] ml-0.5">*</span>}
      </label>
      <label
        className="relative flex flex-col items-center justify-center h-[180px] rounded-[12px] border-[1.6px] border-dashed cursor-pointer transition-all
          bg-[#edeee8] border-[rgba(11,13,12,0.16)] hover:border-[#b7ff00]/50
          dark:bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.12)] dark:hover:border-[#b7ff00]/50"
      >
        <input type="file" accept={accept} className="sr-only" />
        {/* Upload icon */}
        <svg
          width="32" height="32" viewBox="0 0 32 32" fill="none"
          className="mb-3 text-[#6c7668]"
        >
          <path d="M10.667 21.333C8 21.333 5.333 19.2 5.333 16c0-2.667 1.867-4.933 4.4-5.2C10.533 7.867 13.067 6 16 6c3.6 0 6.667 2.8 6.667 6.667h.666C25.333 12.667 27.333 14.667 27.333 17.333S25.333 22 22.667 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19.333 21.333L16 18m0 0l-3.333 3.333M16 18v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <p className="text-[13px] text-center leading-relaxed">
          <span className="text-[#b7ff00] font-semibold">Click to upload</span>
          <span className="text-[#3b4239] dark:text-[#a6b0a3]"> or drag &amp; drop</span>
        </p>
        <p className="text-[13px] text-[#6c7668] mt-1">{hint}</p>
      </label>
    </div>
  );
}
