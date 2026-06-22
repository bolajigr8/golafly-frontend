"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Video,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import { CountryDropdown, type Country } from "@/components/ui/county-dropdown";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  bookConsultationSchema,
  type BookConsultationFormData,
} from "@/schema/book-consultation";

const PROGRAMS = [
  { value: "football-tourism", label: "Football Tourism" },
  { value: "player-management", label: "Player Management" },
  { value: "sports-marketing", label: "Sports Marketing" },
  { value: "matchday-experiences", label: "Matchday Experiences" },
  { value: "trial-showcase", label: "Trial & Showcase" },
  { value: "academy", label: "Football Academy" },
  { value: "iconic-venues", label: "Iconic Venues" },
  { value: "other", label: "Other / General" },
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Spain",
  "Germany",
  "France",
  "Italy",
  "Portugal",
  "Netherlands",
  "Nigeria",
  "Ghana",
  "South Africa",
  "Brazil",
  "Argentina",
  "Mexico",
  "Canada",
  "Australia",
  "Japan",
  "Other",
];

function getMinDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

interface ConsultationFormProps {
  defaultProgram?: string;
}

export function ConsultationForm({ defaultProgram }: ConsultationFormProps) {
  const form = useForm<BookConsultationFormData>({
    resolver: zodResolver(bookConsultationSchema),
    defaultValues: {
      program: defaultProgram || "",
      fullName: "",
      email: "",
      phone: "",
      country: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
      acceptTerms: undefined as unknown as true,
    },
  });

  function onSubmit(data: BookConsultationFormData) {
    fetch("/api/hubspot/consultation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to sync consultation booking");
        toast.success("Consultation booked successfully!", {
          description:
            "You'll receive a confirmation email with your video call link within 24 hours.",
          position: "bottom-right",
        });
        form.reset();
      })
      .catch((error) => {
        console.error("Consultation submit failed", error);
        toast.error("Booking failed", {
          description: "Please try again in a moment.",
          position: "bottom-right",
        });
      });
  }

  return (
    <div id="book-form" className="bg-lp-bg scroll-mt-[80px]">
      <div className="container-custom px-custom py-[60px] lg:py-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-[40px] lg:gap-[60px] items-start">
          {/* Left: Form */}
          <div className="bg-lp-bg-card border border-lp-border rounded-[8px] p-[24px] lg:p-[40px]">
            {/* Header */}
            <div className="flex items-center gap-[12px] mb-[8px]">
              <div className="size-[40px] rounded-full bg-brand-gold-main/10 flex items-center justify-center">
                <Video className="size-[20px] text-brand-gold-main" />
              </div>
              <h2 className="text-lp-text-heading text-[22px] lg:text-[28px] font-bold uppercase tracking-[1px]">
                Book a Video Consultation
              </h2>
            </div>
            <p className="text-lp-text-muted text-[14px] lg:text-[15px] mb-[32px]">
              Schedule a one-on-one video call with our team to discuss your
              needs, explore options, and get personalized recommendations.
            </p>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-[28px]"
            >
              {/* Program Selection */}
              <div>
                <h3 className="text-lp-text-heading text-[16px] font-semibold mb-[16px]">
                  What Would You Like to Discuss?
                </h3>
                <Controller
                  name="program"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger className="w-full bg-form-input-bg border-form-input-border text-lp-text-heading">
                          <SelectValue placeholder="Select a Program or Topic" />
                        </SelectTrigger>
                        <SelectContent className="bg-lp-bg-alt border-form-input-border">
                          {PROGRAMS.map((p) => (
                            <SelectItem
                              key={p.value}
                              value={p.value}
                              className="text-lp-text-heading"
                            >
                              {p.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              {/* Personal Information */}
              <div>
                <h3 className="text-lp-text-heading text-[16px] font-semibold mb-[16px] flex items-center gap-[8px]">
                  <User className="size-[16px] text-brand-gold-main" />
                  Your Details
                </h3>
                <FieldGroup>
                  <Controller
                    name="fullName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel className="text-lp-text-heading">
                          Full Name *
                        </FieldLabel>
                        <Input
                          {...field}
                          placeholder="Enter your full name"
                          className="bg-form-input-bg border-form-input-border text-lp-text-heading placeholder:text-form-placeholder"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                    <Controller
                      name="email"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel className="text-lp-text-heading flex items-center gap-[6px]">
                            <Mail className="size-[14px] text-brand-gold-main" />
                            Email Address *
                          </FieldLabel>
                          <Input
                            {...field}
                            type="email"
                            placeholder="your@email.com"
                            className="bg-form-input-bg border-form-input-border text-lp-text-heading placeholder:text-form-placeholder"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                    <Controller
                      name="phone"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel className="text-lp-text-heading flex items-center gap-[6px]">
                            <Phone className="size-[14px] text-brand-gold-main" />
                            Phone / WhatsApp *
                          </FieldLabel>
                          <Input
                            {...field}
                            type="tel"
                            placeholder="+44 7123 456789"
                            className="bg-form-input-bg border-form-input-border text-lp-text-heading placeholder:text-form-placeholder"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  </div>

                  <Controller
                    name="country"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel className="text-lp-text-heading">
                          Country *
                        </FieldLabel>
                        <CountryDropdown
                          triggerClassName="w-full bg-form-input-bg border-form-input-border text-lp-text-heading"
                          onChange={(selectedCountry: Country) => field.onChange(selectedCountry.name)}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </div>

              {/* Schedule */}
              <div>
                <h3 className="text-lp-text-heading text-[16px] font-semibold mb-[16px] flex items-center gap-[8px]">
                  <Calendar className="size-[16px] text-brand-gold-main" />
                  Preferred Schedule
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                  <Controller
                    name="preferredDate"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel className="text-lp-text-heading">
                          Preferred Date *
                        </FieldLabel>
                        <Input
                          {...field}
                          type="date"
                          min={getMinDate()}
                          className="bg-form-input-bg border-form-input-border text-lp-text-heading"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  <Controller
                    name="preferredTime"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel className="text-lp-text-heading flex items-center gap-[6px]">
                          <Clock className="size-[14px] text-brand-gold-main" />
                          Preferred Time (CET) *
                        </FieldLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="w-full bg-form-input-bg border-form-input-border text-lp-text-heading">
                            <SelectValue placeholder="Select Time Slot" />
                          </SelectTrigger>
                          <SelectContent className="bg-lp-bg-alt border-form-input-border">
                            {TIME_SLOTS.map((t) => (
                              <SelectItem
                                key={t}
                                value={t}
                                className="text-lp-text-heading"
                              >
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <h3 className="text-lp-text-heading text-[16px] font-semibold mb-[16px] flex items-center gap-[8px]">
                  <MessageSquare className="size-[16px] text-brand-gold-main" />
                  Additional Details
                </h3>
                <Controller
                  name="message"
                  control={form.control}
                  render={({ field }) => (
                    <Field>
                      <FieldLabel className="text-lp-text-heading">
                        Tell us about your needs (optional)
                      </FieldLabel>
                      <Textarea
                        {...field}
                        rows={4}
                        placeholder="Briefly describe what you'd like to discuss on the call..."
                        className="bg-form-input-bg border-form-input-border text-lp-text-heading placeholder:text-form-placeholder resize-none"
                      />
                    </Field>
                  )}
                />
              </div>

              {/* Terms */}
              <Controller
                name="acceptTerms"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-start gap-[12px]">
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="border-brand-gold-main data-[state=checked]:bg-brand-gold-main data-[state=checked]:text-black mt-1 shrink-0"
                      />
                      <Label className="text-lp-text-subtle inline text-[12px] leading-[18px]">
                        * By booking a consultation, you agree to our{" "}
                        <span className="text-brand-gold-main">
                          Privacy Policy
                        </span>{" "}
                        and <span className="text-brand-gold-main">Terms</span>.
                        We&apos;ll send you a confirmation email with your video
                        call link.
                      </Label>
                    </div>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Submit */}
              <button type="submit" className="btn-primary w-full">
                BOOK MY CONSULTATION
              </button>
            </form>
          </div>

          {/* Right: Info Panel */}
          <div className="space-y-[24px] lg:sticky lg:top-[100px]">
            {/* How It Works */}
            <div className="bg-lp-bg-card border border-lp-border rounded-[8px] p-[24px]">
              <h3 className="text-lp-text-heading text-[16px] font-bold uppercase tracking-[1px] mb-[20px]">
                How It Works
              </h3>
              <div className="space-y-[20px]">
                {[
                  {
                    step: "1",
                    title: "Choose Your Topic",
                    desc: "Select the program or service you're interested in.",
                  },
                  {
                    step: "2",
                    title: "Pick a Date & Time",
                    desc: "Choose a convenient time for your 30-minute video call.",
                  },
                  {
                    step: "3",
                    title: "Receive Confirmation",
                    desc: "Get an email with your Google Meet or Zoom link.",
                  },
                  {
                    step: "4",
                    title: "Meet Our Team",
                    desc: "Discuss your goals and get personalized advice.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-[12px]">
                    <div className="size-[28px] rounded-full border-2 border-brand-gold-main flex items-center justify-center shrink-0">
                      <span className="text-brand-gold-main text-[12px] font-bold">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <p className="text-lp-text-heading text-[14px] font-semibold">
                        {item.title}
                      </p>
                      <p className="text-lp-text-muted text-[13px]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-lp-bg-card border border-lp-border rounded-[8px] p-[24px]">
              <h3 className="text-lp-text-heading text-[16px] font-bold uppercase tracking-[1px] mb-[16px]">
                What to Expect
              </h3>
              <ul className="space-y-[12px]">
                {[
                  "30-minute one-on-one video call",
                  "Personalized program recommendations",
                  "Pricing & availability details",
                  "Q&A with our expert team",
                  "No obligation — completely free",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] text-lp-text-muted text-[13px]"
                  >
                    <svg
                      className="size-[16px] text-brand-gold-main shrink-0 mt-[2px]"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M13.3 4.3L6 11.6L2.7 8.3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="bg-lp-bg-card border border-lp-border rounded-[8px] p-[24px]">
              <h3 className="text-lp-text-heading text-[16px] font-bold uppercase tracking-[1px] mb-[16px]">
                Prefer Email?
              </h3>
              <p className="text-lp-text-muted text-[13px] mb-[12px]">
                If you&apos;d rather reach out directly, send us an email and
                we&apos;ll get back to you within 24 hours.
              </p>
              <a
                href="mailto:info@golafly.com"
                className="text-brand-gold-main text-[14px] font-semibold hover:underline"
              >
                info@golafly.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
