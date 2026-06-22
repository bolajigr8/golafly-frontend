"use client";

import { RegField, RegSelectField, RegSectionTitle, RegNavBar, RegDivider, RegSectionLabel } from "./registration-ui";
import type { S4, Errors } from "./types";
import { TOTAL_STEPS } from "./types";

interface Props {
  data: S4;
  update: (k: keyof S4) => (v: string) => void;
  termsAccepted: boolean;
  setTermsAccepted: (v: boolean) => void;
  errors: Errors;
  clearError: (k: string) => void;
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
}

export default function StepContact({
  data, update, termsAccepted, setTermsAccepted, errors, clearError,
  step, onNext, onBack, onSubmit, submitting,
}: Props) {
  return (
    <>
      <RegSectionTitle
        title="Emergency Contact"
        sub="Required for travel programmes and club placements."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <RegField
          label="Contact Full Name"
          value={data.ecName}
          onChange={update("ecName")}
          placeholder="e.g. María Sánchez"
          required
          error={errors.ecName}
        />
        <RegSelectField
          label="Relationship"
          value={data.ecRel}
          onChange={update("ecRel")}
          options={["Parent / Guardian", "Sibling", "Spouse / Partner", "Agent / Manager", "Other"]}
          required
          error={errors.ecRel}
        />
        <RegField
          label="Phone / WhatsApp"
          value={data.ecPhone}
          onChange={update("ecPhone")}
          type="tel"
          placeholder="+34 6XX XXX XXX"
          required
          error={errors.ecPhone}
        />
        <RegField
          label="Email"
          value={data.ecEmail}
          onChange={update("ecEmail")}
          type="email"
          placeholder="contact@example.com"
        />
      </div>

      <RegDivider />

      {/* Parent / Guardian + Agent */}
      <RegSectionLabel>Parent / Guardian</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <RegField label="Guardian Name" value={data.guardianName} onChange={update("guardianName")} placeholder="e.g. Mr. Ekanem Trust" />
        <RegField label="Guardian Phone" value={data.guardianPhone} onChange={update("guardianPhone")} type="tel" placeholder="+234 8XX XXX XXXX" />
      </div>

      <RegSectionLabel>Agent (if any)</RegSectionLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-2">
        <RegField label="Agent / Agency Name" value={data.agentName} onChange={update("agentName")} placeholder="e.g. GoalLink Agency" />
        <RegField label="Agent Phone" value={data.agentPhone} onChange={update("agentPhone")} type="tel" placeholder="+234 9XX XXX XXXX" />
        <div className="sm:col-span-2">
          <RegField label="Agent Email" value={data.agentEmail} onChange={update("agentEmail")} type="email" placeholder="agent@example.com" />
        </div>
      </div>

      <RegDivider />

      {/* Additional Notes — full-width textarea */}
      <div className="flex flex-col gap-[9px]">
        <label className="text-[12px] font-semibold tracking-[0.48px]
          text-[#3b4239] dark:text-[#a6b0a3]">
          Additional Notes
        </label>
        <textarea
          value={data.notes}
          onChange={e => update("notes")(e.target.value)}
          rows={4}
          placeholder="Any medical conditions, special requirements, or additional information our team should know…"
          className="rounded-[12px] border-[0.8px] px-4 py-3 text-[14px] outline-none resize-none transition-all
            bg-[#edeee8] border-[rgba(11,13,12,0.16)] text-[#1a1e1b] placeholder:text-[#757575]
            dark:bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.12)] dark:text-[#f5f7f3]
            focus:border-[#b7ff00] focus:ring-2 focus:ring-[#b7ff00]/20"
        />
      </div>

      {/* Terms & Conditions */}
      <div
        className={`mt-5 p-5 rounded-[12px] border-[0.8px] flex gap-3 transition-colors
          ${errors.terms
            ? "border-red-400 bg-red-50 dark:bg-red-950/20"
            : "border-[rgba(11,13,12,0.08)] bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.06)] dark:bg-[#0b0d0c] bg-[#edeee8]"
          }`}
      >
        <input
          type="checkbox"
          id="reg-terms"
          checked={termsAccepted}
          onChange={e => { setTermsAccepted(e.target.checked); clearError("terms"); }}
          className="w-4 h-4 mt-0.5 flex-shrink-0 cursor-pointer accent-[#b7ff00]"
        />
        <label
          htmlFor="reg-terms"
          className="text-[13px] leading-[1.5] cursor-pointer
            text-[#3b4239] dark:text-[#a6b0a3]"
        >
          I confirm that all information provided is accurate and complete. I agree to the{" "}
          <a
            href="/legal/terms"
            className="text-[#6dbe45] dark:text-[#b7ff00] hover:underline"
          >
            Terms &amp; Conditions
          </a>{" "}
          and{" "}
          <a
            href="/legal/privacy"
            className="text-[#6dbe45] dark:text-[#b7ff00] hover:underline"
          >
            Privacy Policy
          </a>
          .
        </label>
      </div>
      {errors.terms && (
        <p className="text-red-500 text-xs mt-2">{errors.terms}</p>
      )}

      <RegNavBar
        step={step} total={TOTAL_STEPS}
        onBack={onBack} onNext={onNext}
        onSubmit={onSubmit} submitting={submitting}
        termsAccepted={termsAccepted}
      />
    </>
  );
}
