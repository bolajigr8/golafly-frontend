"use client";

import { RegField, RegSelectField, RegSectionTitle, RegNavBar } from "./registration-ui";
import { CountryDropdown, type Country } from "@/components/ui/county-dropdown";
import type { S1, Errors } from "./types";
import { LANGUAGE_OPTIONS, TOTAL_STEPS } from "./types";

function RegCountryField({
  label, defaultAlpha3, onChange, required, error,
}: {
  label: string;
  defaultAlpha3?: string;
  onChange: (c: Country) => void;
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
      <CountryDropdown
        defaultValue={defaultAlpha3}
        onChange={onChange}
        placeholder={`Select country`}
        triggerClassName="w-full h-[44px] rounded-[12px] border-[0.8px] px-4 text-[14px]
          bg-[#edeee8] border-[rgba(11,13,12,0.16)] text-[#1a1e1b]
          dark:bg-[#0b0d0c] dark:border-[rgba(245,247,243,0.12)] dark:text-[#f5f7f3]
          focus:border-[#b7ff00] focus:ring-2 focus:ring-[#b7ff00]/20 outline-none"
      />
      {error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
}

interface Props {
  data: S1;
  update: (k: keyof S1) => (v: string) => void;
  setCountry: (field: "nationality" | "countryOfResidence", country: Country) => void;
  toggleLanguage: (lang: string) => void;
  errors: Errors;
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
  termsAccepted: boolean;
}

export default function StepPersonal({
  data, update, setCountry, toggleLanguage, errors,
  step, onNext, onBack, onSubmit, submitting, termsAccepted,
}: Props) {
  return (
    <>
      <RegSectionTitle
        title="Personal Information"
        sub="Your basic details as they appear on official documents."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <RegField label="First Name" value={data.firstName} onChange={update("firstName")} placeholder="e.g. David" required error={errors.firstName} />
        <RegField label="Last Name" value={data.lastName} onChange={update("lastName")} placeholder="e.g. Sánchez" required error={errors.lastName} />
        <RegField label="Email Address" value={data.email} onChange={update("email")} type="email" placeholder="david@example.com" required error={errors.email} />
        <RegField label="Phone / WhatsApp" value={data.phoneNumber} onChange={update("phoneNumber")} type="tel" placeholder="+34 6XX XXX XXX" required error={errors.phoneNumber} />
        <RegField label="Date of Birth" value={data.dateOfBirth} onChange={update("dateOfBirth")} type="date" required error={errors.dateOfBirth} />
        <RegSelectField
          label="Gender"
          value={data.gender}
          onChange={update("gender")}
          options={["Male", "Female", "Non-binary", "Prefer not to say"]}
          required
          error={errors.gender}
        />
        <RegCountryField
          label="Nationality"
          defaultAlpha3={data.nationalityCode || undefined}
          onChange={c => setCountry("nationality", c)}
          required
          error={errors.nationality}
        />
        <RegCountryField
          label="Country of Residence"
          defaultAlpha3={data.countryOfResidenceCode || undefined}
          onChange={c => setCountry("countryOfResidence", c)}
          required
          error={errors.countryOfResidence}
        />
        <div className="flex flex-col gap-[9px]">
          <RegField label="Passport Number" value={data.passportNumber} onChange={update("passportNumber")} placeholder="e.g. AAA123456" />
          <p className="text-[12px] text-[#6c7668] -mt-1">Used for travel arrangements only</p>
        </div>
        <RegField label="City" value={data.city} onChange={update("city")} placeholder="Barcelona" />
        <div className="sm:col-span-2">
          <RegField label="Address" value={data.fullAddress} onChange={update("fullAddress")} placeholder="Street, number, postal code" />
        </div>
      </div>

      {/* Languages — pill multi-select */}
      <div className="mt-6">
        <p className="text-[12px] font-semibold tracking-[0.48px] mb-3
          text-[#3b4239] dark:text-[#a6b0a3]">
          Languages Spoken
        </p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGE_OPTIONS.map(l => (
            <button
              key={l}
              type="button"
              onClick={() => toggleLanguage(l)}
              className={`px-4 py-[7px] rounded-full text-[13px] font-semibold border-[0.8px] transition-all duration-200 ${
                data.languages.includes(l)
                  ? "border-[#b7ff00] bg-[rgba(183,255,0,0.12)] text-[#282d29] dark:text-[#f5f7f3] shadow-[0_0_8px_rgba(183,255,0,0.25)]"
                  : "border-[rgba(11,13,12,0.16)] bg-[#edeee8] text-[#282d29] hover:border-[rgba(11,13,12,0.3)] dark:border-[rgba(245,247,243,0.12)] dark:bg-[#0b0d0c] dark:text-[#a6b0a3]"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <RegNavBar step={step} total={TOTAL_STEPS} onBack={onBack} onNext={onNext} onSubmit={onSubmit} submitting={submitting} termsAccepted={termsAccepted} />
    </>
  );
}
