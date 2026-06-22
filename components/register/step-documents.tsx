"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { RegSectionTitle, RegNavBar, RegDivider, RegSectionLabel } from "./registration-ui";
import { TOTAL_STEPS } from "./types";

// ─── UploadZone ───────────────────────────────────────────────────────────────

function UploadZone({
  label, hint, required, file, onChange,
}: {
  label: string;
  hint: string;
  required?: boolean;
  file: File | null;
  onChange: (f: File | null) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-[9px]">
      <label className="text-[12px] font-semibold tracking-[0.48px]
        text-[#3b4239] dark:text-[#a6b0a3]">
        {label}
        {required && <span className="text-[#b7ff00] ml-0.5">*</span>}
      </label>

      <div
        onClick={() => ref.current?.click()}
        className={`relative flex flex-col items-center justify-center h-[180px] rounded-[12px] border-[1.6px] border-dashed cursor-pointer transition-all
          ${file
            ? "border-[#b7ff00] bg-[rgba(183,255,0,0.06)]"
            : "bg-[#edeee8] border-[rgba(11,13,12,0.16)] hover:border-[#b7ff00]/50 dark:bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.12)] dark:hover:border-[#b7ff00]/50"
          }`}
      >
        <input
          ref={ref}
          type="file"
          className="sr-only"
          onChange={e => onChange(e.target.files?.[0] ?? null)}
        />

        {file ? (
          <>
            <div className="w-8 h-8 rounded-full bg-[#b7ff00]/20 flex items-center justify-center mb-2">
              <Check className="w-4 h-4 text-[#6f9e00]" strokeWidth={2.5} />
            </div>
            <span className="text-[13px] text-[#6f9e00] font-semibold truncate max-w-[200px] px-2 text-center">
              {file.name}
            </span>
          </>
        ) : (
          <>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mb-3 text-[#6c7668]">
              <path d="M10.667 21.333C8 21.333 5.333 19.2 5.333 16c0-2.667 1.867-4.933 4.4-5.2C10.533 7.867 13.067 6 16 6c3.6 0 6.667 2.8 6.667 6.667h.666C25.333 12.667 27.333 14.667 27.333 17.333S25.333 22 22.667 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19.333 21.333L16 18m0 0l-3.333 3.333M16 18v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-[13px] text-center">
              <span className="text-[#b7ff00] font-semibold">Click to upload</span>
              <span className="text-[#3b4239] dark:text-[#a6b0a3]"> or drag &amp; drop</span>
            </p>
            <p className="text-[13px] text-[#6c7668] mt-1">{hint}</p>
          </>
        )}
      </div>
    </div>
  );
}

// ─── File state type ──────────────────────────────────────────────────────────

export type S3Files = {
  profile_photo: File | null;
  action_photo: File | null;
  passport_document: File | null;
  medical_certificate: File | null;
  player_cv: File | null;
  training_club_reference: File | null;
};

// ─── StepDocuments ────────────────────────────────────────────────────────────

interface Props {
  files: S3Files;
  setFile: (key: keyof S3Files, file: File | null) => void;
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
  termsAccepted: boolean;
}

export default function StepDocuments({
  files, setFile,
  step, onNext, onBack, onSubmit, submitting, termsAccepted,
}: Props) {
  return (
    <>
      <RegSectionTitle
        title="Documents & Media"
        sub="Upload supporting documents for your application. All files are encrypted and handled securely."
      />

      {/* Photos — profile_photo and action_photo are optional */}
      <RegSectionLabel>Photos</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
        <UploadZone
          label="Profile Photo"
          hint="JPG / PNG, max 5MB"
          file={files.profile_photo}
          onChange={f => setFile("profile_photo", f)}
        />
        <UploadZone
          label="Action Photo"
          hint="JPG / PNG, max 5MB"
          file={files.action_photo}
          onChange={f => setFile("action_photo", f)}
        />
      </div>

      <RegDivider />

      {/* Official Documents — passport_document is optional */}
      <RegSectionLabel>Official Documents</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <UploadZone
          label="Passport / ID Scan"
          hint="PDF / JPG, max 10MB"
          file={files.passport_document}
          onChange={f => setFile("passport_document", f)}
        />
        <UploadZone
          label="Medical Certificate"
          hint="PDF, max 10MB"
          file={files.medical_certificate}
          onChange={f => setFile("medical_certificate", f)}
        />
        <UploadZone
          label="Player CV"
          hint="PDF, max 5MB"
          file={files.player_cv}
          onChange={f => setFile("player_cv", f)}
        />
        <UploadZone
          label="Training / Club Reference"
          hint="PDF / JPG, max 5MB"
          file={files.training_club_reference}
          onChange={f => setFile("training_club_reference", f)}
        />
      </div>

      <p className="text-[12px] leading-relaxed mt-6 text-[#6c7668]">
        Your documents are stored with AES-256 encryption and never shared without your explicit consent. See our{" "}
        <a href="/legal/privacy" className="text-[#6dbe45] dark:text-[#b7ff00] hover:underline">
          Privacy Policy
        </a>
        .
      </p>

      <RegNavBar
        step={step} total={TOTAL_STEPS}
        onBack={onBack} onNext={onNext}
        onSubmit={onSubmit} submitting={submitting}
        termsAccepted={termsAccepted}
      />
    </>
  );
}
