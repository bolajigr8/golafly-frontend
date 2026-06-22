"use client";

import React, { useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { CheckCircle2, Loader2, ArrowLeft, Info, ClipboardList } from "lucide-react";

import { cityPartnerSchema, CityPartnerFormData } from "@/schema/partner";
import { cn } from "@/lib/utils";
import { useCreateScoutingPartnerApplication } from "@/hooks/use-programs";
import { CountryDropdown } from "@/components/ui/county-dropdown";
import { countries } from "country-data-list";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const AREAS_OF_EXPERIENCE = [
  "Football Coach",
  "Academy Owner/Staff",
  "Event Organizer",
  "Scout / Agent",
  "Sports Entrepreneur",
  "Other",
];

const LOCAL_CAPABILITIES = ["Access to Fields", "Certified Coaches", "Local Player Network"];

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

export default function ApplyNowClient() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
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

  function toggleArray(
    field: "areasOfExperience" | "localCapabilities",
    value: string
  ) {
    const current =
      field === "areasOfExperience" ? areasOfExperience : localCapabilities;
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, updated, { shouldValidate: true });
  }

  const { mutateAsync: createApplication } = useCreateScoutingPartnerApplication();

  async function onSubmit(data: CityPartnerFormData) {
    try {
      const formData = new FormData();
      formData.append("full_name", data.fullName);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("country", data.country);
      formData.append("current_role", data.currentRole);

      data.areasOfExperience.forEach((area) => {
        formData.append("areas_of_experience[]", area);
      });
      if (data.areasOfExperienceOther && data.areasOfExperience.includes("Other")) {
        formData.append("areas_of_experience[]", `Other: ${data.areasOfExperienceOther}`);
      }

      data.localCapabilities.forEach((cap) => {
        formData.append("local_resources[]", cap);
      });

      formData.append("execution_plan", data.eventExecutionPlan);
      formData.append("estimated_players", data.estimatedPlayers);
      formData.append("motivation", data.motivation);
      formData.append("partnership_acknowledged", data.isPartnership ? "1" : "0");
      formData.append("terms_accepted", data.acceptTerms ? "1" : "0");

      if (data.cvFile && data.cvFile.length > 0) {
        formData.append("portfolio", data.cvFile[0]);
      }

      await createApplication(formData);

      // Fire HubSpot in the background — intentionally not awaited
      fetch("/api/hubspot/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          country: data.country,
          currentRole: data.currentRole,
          areasOfExperience: data.areasOfExperience,
          areasOfExperienceOther: data.areasOfExperienceOther,
          localCapabilities: data.localCapabilities,
          eventExecutionPlan: data.eventExecutionPlan,
          estimatedPlayers: data.estimatedPlayers,
          motivation: data.motivation,
          isPartnership: data.isPartnership,
          acceptTerms: data.acceptTerms,
        }),
      }).catch((err) => console.error("HubSpot partner sync failed:", err));

      setSubmitted(true);
    } catch (error) {
      console.error("City partner submit failed", error);
    }
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center px-4 py-16 lg:py-24"
      style={{
        background:
          "radial-gradient(ellipse at top, #0d2a1c 0%, #001c10 60%, #00140b 100%)",
      }}
    >
      <div className="w-full max-w-[800px] flex flex-col gap-8">
        {/* Back link */}
        <Link
          href="/partner"
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm w-fit"
        >
          <ArrowLeft className="size-4" />
          Back to Partner page
        </Link>

        {/* ─── Header ─── */}
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-brand-gold-main font-medium text-[26px]">
            Apply to Become a
          </p>
          <h1 className="text-white font-extrabold text-4xl lg:text-5xl tracking-tight">
            Golafly City Partner
          </h1>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold-main/60 to-transparent my-1" />
          <p className="text-white font-semibold text-lg">
            Build Football Opportunities in Your City
          </p>
          <p className="text-white/60 text-sm max-w-md">
            Join Golafly and organize Golafly Global Scouting Camps in your city.
          </p>
          {/* <Link
            href="#form"
            className="mt-2 inline-block bg-gradient-to-b from-yellow-200 to-yellow-500 border-b-2 border-yellow-700 text-yellow-900 font-bold px-7 py-2.5 rounded text-[15px] shadow-lg hover:opacity-90 transition-opacity"
          >
            Become a City Partner
          </Link> */}
        </div>

        {/* ─── Before You Apply ─── */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Info className="size-5 text-brand-gold-main shrink-0" />
            <h2 className="text-brand-gold-main font-semibold text-[20px]">
              Before You Apply
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-brand-gold-main/60 to-transparent" />
          </div>
          <div className="border border-white/5 rounded-lg p-6 bg-black/25 shadow-inner">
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
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <CheckCircle2 className="size-20 text-brand-gold-main" />
            <h2 className="text-white font-bold text-3xl">Application Submitted!</h2>
            <p className="text-white/70 text-sm max-w-sm">
              We&apos;ve received your application. Our team will review it and
              contact you shortly.
            </p>
            <Link
              href="/partner"
              className="mt-4 inline-block bg-gradient-to-b from-yellow-200 to-yellow-500 border-b-2 border-yellow-700 text-yellow-900 font-bold px-6 py-2.5 rounded text-[15px] shadow-lg"
            >
              Back to Partner Page
            </Link>
          </div>
        ) : (
          <form id="form" onSubmit={handleSubmit(onSubmit)}>
            {/* Form section header */}
            <div className="flex items-center gap-3 mb-4">
              <ClipboardList className="size-5 text-brand-gold-main shrink-0" />
              <h2 className="text-brand-gold-main font-semibold text-[20px]">
                Application Form
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-brand-gold-main/60 to-transparent" />
            </div>

            <div className="border border-white/[0.08] rounded-lg p-6 sm:p-8 bg-[rgba(4,26,15,0.4)] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.5)] [&_[data-slot=field-label]]:text-[#e5f0e1] [&_[data-slot=input]]:bg-[rgba(10,40,25,0.7)] [&_[data-slot=input]]:border-black/40 [&_[data-slot=input]]:text-white [&_[data-slot=input]]:placeholder:text-white/30 [&_[data-slot=field-description]]:text-white/50 [&_[data-slot=field-legend]]:text-white [&_textarea]:bg-[rgba(10,40,25,0.7)] [&_textarea]:border-black/40 [&_textarea]:text-white [&_textarea]:placeholder:text-white/30">

              <FieldGroup>

                {/* ── 1. Personal Information ── */}
                <FieldSet>
                  <FieldLegend>1. Personal Information</FieldLegend>
                  <FieldGroup>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field>
                        <FieldLabel htmlFor="partner-fullname">Full Name</FieldLabel>
                        <Input
                          id="partner-fullname"
                          placeholder="Your full name"
                          aria-invalid={!!errors.fullName}
                          {...register("fullName")}
                        />
                        <FieldError errors={[errors.fullName]} />
                      </Field>

                      <Field>
                        <FieldLabel htmlFor="partner-email">Email Address</FieldLabel>
                        <Input
                          id="partner-email"
                          type="email"
                          placeholder="your@email.com"
                          aria-invalid={!!errors.email}
                          {...register("email")}
                        />
                        <FieldError errors={[errors.email]} />
                      </Field>

                      <Field>
                        <FieldLabel htmlFor="partner-phone">Phone Number</FieldLabel>
                        <Input
                          id="partner-phone"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          aria-invalid={!!errors.phone}
                          {...register("phone")}
                        />
                        <FieldError errors={[errors.phone]} />
                      </Field>

                      <Field>
                        <FieldLabel>Country</FieldLabel>
                        <CountryDropdown
                          placeholder="Select your country"
                          onChange={(c) =>
                            setValue("country", c.name, { shouldValidate: true })
                          }
                          triggerClassName={cn(
                            "w-full border border-input bg-[rgba(10,40,25,0.7)] text-white placeholder:text-white/30 rounded-md px-3 h-10 text-sm",
                            errors.country && "border-destructive"
                          )}
                        />
                        <FieldError errors={[errors.country]} />
                      </Field>
                    </div>
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── 2. Professional Background ── */}
                <FieldSet>
                  <FieldLegend>2. Professional Background</FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="partner-role">Current Role</FieldLabel>
                      <Input
                        id="partner-role"
                        placeholder="e.g. Football Coach, Academy Director..."
                        aria-invalid={!!errors.currentRole}
                        {...register("currentRole")}
                      />
                      <FieldError errors={[errors.currentRole]} />
                    </Field>

                    <Field>
                      <FieldLabel>Areas of Experience</FieldLabel>
                      <FieldDescription>Select all that apply</FieldDescription>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-1">
                        {AREAS_OF_EXPERIENCE.map((area) => {
                          const checked = areasOfExperience.includes(area);
                          return (
                            <Field key={area} orientation="horizontal">
                              <Checkbox
                                id={`area-${area}`}
                                checked={checked}
                                onCheckedChange={() =>
                                  toggleArray("areasOfExperience", area)
                                }
                                className="data-[state=checked]:bg-brand-gold-main data-[state=checked]:border-brand-gold-main border-white/30"
                              />
                              <FieldLabel
                                htmlFor={`area-${area}`}
                                className="font-normal text-[#e5f0e1]"
                              >
                                {area}
                              </FieldLabel>
                            </Field>
                          );
                        })}
                      </div>
                      <FieldError errors={[errors.areasOfExperience as { message?: string }]} />
                      {areasOfExperience.includes("Other") && (
                        <Field className="mt-2">
                          <FieldLabel htmlFor="partner-other-area">Please specify</FieldLabel>
                          <Input
                            id="partner-other-area"
                            placeholder="Describe your background..."
                            {...register("areasOfExperienceOther")}
                          />
                        </Field>
                      )}
                    </Field>
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── Upload CV ── */}
                <FieldSet>
                  <FieldLegend variant="label" className="text-brand-gold-main">
                    Upload Your CV / Portfolio
                  </FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="partner-cv">CV / Portfolio File</FieldLabel>
                      <FieldDescription>PDF, DOC, or DOCX accepted</FieldDescription>
                      <Input
                        id="partner-cv"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        {...register("cvFile")}
                      />
                    </Field>
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── Local Capability ── */}
                <FieldSet>
                  <FieldLegend variant="label" className="text-brand-gold-main">
                    Local Capability
                  </FieldLegend>
                  <FieldDescription className="text-white/50 -mt-4">
                    What resources do you have locally?
                  </FieldDescription>
                  <FieldGroup>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {LOCAL_CAPABILITIES.map((cap) => {
                        const checked = localCapabilities.includes(cap);
                        return (
                          <Field key={cap} orientation="horizontal">
                            <Checkbox
                              id={`cap-${cap}`}
                              checked={checked}
                              onCheckedChange={() =>
                                toggleArray("localCapabilities", cap)
                              }
                              className="data-[state=checked]:bg-brand-gold-main data-[state=checked]:border-brand-gold-main border-white/30"
                            />
                            <FieldLabel
                              htmlFor={`cap-${cap}`}
                              className="font-normal text-[#e5f0e1]"
                            >
                              {cap}
                            </FieldLabel>
                          </Field>
                        );
                      })}
                    </div>
                    <FieldError errors={[errors.localCapabilities as { message?: string }]} />
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── Event Execution Plan ── */}
                <FieldSet>
                  <FieldLegend variant="label" className="text-brand-gold-main">
                    Event Execution Plan
                  </FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="partner-event-plan">
                        How will you organize the camp?
                      </FieldLabel>
                      <Textarea
                        id="partner-event-plan"
                        rows={4}
                        placeholder="Describe your plan in detail..."
                        aria-invalid={!!errors.eventExecutionPlan}
                        className={cn("resize-none", errors.eventExecutionPlan && "border-destructive")}
                        {...register("eventExecutionPlan")}
                      />
                      <FieldError errors={[errors.eventExecutionPlan]} />
                    </Field>
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── Estimated Players ── */}
                <FieldSet>
                  <FieldLegend variant="label" className="text-brand-gold-main">
                    Estimated Players for First Camp
                  </FieldLegend>
                  <FieldGroup>
                    <div className="flex gap-6 flex-wrap">
                      {PLAYER_ESTIMATES.map((opt) => (
                        <Field key={opt} orientation="horizontal">
                          <Checkbox
                            id={`players-${opt}`}
                            checked={estimatedPlayers === opt}
                            onCheckedChange={() =>
                              setValue("estimatedPlayers", opt, {
                                shouldValidate: true,
                              })
                            }
                            className="data-[state=checked]:bg-brand-gold-main data-[state=checked]:border-brand-gold-main border-white/30 rounded-sm"
                          />
                          <FieldLabel
                            htmlFor={`players-${opt}`}
                            className="font-normal text-[#e5f0e1]"
                          >
                            {opt}
                          </FieldLabel>
                        </Field>
                      ))}
                    </div>
                    <FieldError errors={[errors.estimatedPlayers]} />
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── Motivation & Availability ── */}
                <FieldSet>
                  <FieldLegend variant="label" className="text-brand-gold-main">
                    Motivation &amp; Availability
                  </FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="partner-motivation">
                        Why do you want to partner with Golafly?
                      </FieldLabel>
                      <Textarea
                        id="partner-motivation"
                        rows={4}
                        placeholder="Share your motivation and availability..."
                        aria-invalid={!!errors.motivation}
                        className={cn("resize-none", errors.motivation && "border-destructive")}
                        {...register("motivation")}
                      />
                      <FieldError errors={[errors.motivation]} />
                    </Field>
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                {/* ── Terms ── */}
                <FieldSet>
                  <FieldLegend>Terms &amp; Agreement</FieldLegend>
                  <FieldGroup>
                    <Field orientation="horizontal">
                      <Controller
                        control={control}
                        name="isPartnership"
                        render={({ field }) => (
                          <Checkbox
                            id="partner-is-partnership"
                            checked={!!field.value}
                            onCheckedChange={field.onChange}
                            className="data-[state=checked]:bg-brand-gold-main data-[state=checked]:border-brand-gold-main border-white/30"
                          />
                        )}
                      />
                      <FieldLabel
                        htmlFor="partner-is-partnership"
                        className="font-normal text-[#e5f0e1]"
                      >
                        I understand this is a partnership, not employment
                      </FieldLabel>
                    </Field>
                    <FieldError errors={[errors.isPartnership]} />

                    <Field orientation="horizontal">
                      <Controller
                        control={control}
                        name="acceptTerms"
                        render={({ field }) => (
                          <Checkbox
                            id="partner-accept-terms"
                            checked={!!field.value}
                            onCheckedChange={field.onChange}
                            className="data-[state=checked]:bg-brand-gold-main data-[state=checked]:border-brand-gold-main border-white/30"
                          />
                        )}
                      />
                      <FieldLabel
                        htmlFor="partner-accept-terms"
                        className="font-normal text-[#e5f0e1]"
                      >
                        I agree to Golafly&apos;s{" "}
                        <Link
                          href="/legal/terms"
                          className="text-brand-gold-main underline hover:opacity-80"
                        >
                          terms and guidelines
                        </Link>
                      </FieldLabel>
                    </Field>
                    <FieldError errors={[errors.acceptTerms]} />
                  </FieldGroup>
                </FieldSet>

                {/* ── Submit ── */}
                <Field orientation="horizontal" className="justify-center pt-2">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                className="w-full bg-gradient-to-b from-[#d4af37] to-[#b8860b] text-black text-[16px] font-bold uppercase py-3.5 rounded-[4px] shadow-[0px_4px_10px_0px_rgba(212,175,55,0.3)] hover:from-[#e6c040] hover:to-[#c99a0e] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </Button>
                </Field>

              </FieldGroup>
            </div>
          </form>
        )}

        {/* ─── What Happens Next ─── */}
        <div className="border-t border-brand-gold-main/20 pt-8 flex flex-col gap-4">
          <div className="flex items-center gap-2 justify-center">
            <div className="size-1.5 rounded-sm bg-brand-gold-main" />
            <p className="text-white font-bold text-[16px]">What Happens Next?</p>
            <div className="size-1.5 rounded-sm bg-brand-gold-main" />
          </div>
          <ul className="flex flex-col sm:flex-row gap-4 justify-center items-start sm:items-center">
            {WHAT_HAPPENS_NEXT.map((item, i) => (
              <React.Fragment key={item}>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-brand-gold-main shrink-0" />
                  <span className="text-[#e5f0e1] text-[14px]">{item}</span>
                </li>
                {i < WHAT_HAPPENS_NEXT.length - 1 && (
                  <span className="text-white/20 hidden sm:inline text-lg">→</span>
                )}
              </React.Fragment>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
