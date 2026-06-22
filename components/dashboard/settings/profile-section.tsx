"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { useState } from "react";
import { toast } from "sonner";
import { AuthService } from "@/services/auth";
import { useStore } from "@/store/user-store";

const inputClass =
  "bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus:ring-dash-gold/40 focus:border-dash-gold/60";

const labelClass =
  "text-dash-text-muted text-xs uppercase tracking-wider font-semibold";

// Local schema for just profile fields
const profileBasicSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
});

type ProfileBasicFormValues = z.infer<typeof profileBasicSchema>;

interface ProfileSectionProps {
  defaultValues: ProfileBasicFormValues;
}

export function ProfileSection({ defaultValues }: ProfileSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { syncAdminUser } = useStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileBasicFormValues>({
    resolver: zodResolver(profileBasicSchema),
    defaultValues,
  });

  async function onSubmit(data: ProfileBasicFormValues) {
    setIsSubmitting(true);
    try {
      const response = await AuthService.updateAdminProfile({
        name: data.fullName,
        email: data.email,
      });

      if (response.success) {
        toast.success(response.message || "Profile updated successfully");
        syncAdminUser(response.data.admin);
      } else {
        toast.error(response.message || "Failed to update profile");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "An error occurred while updating profile");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-dash-surface border border-dash-border rounded-xl p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className={labelClass}>Personal Information</h2>
        <button
          type="button"
          onClick={() => reset()}
          className="text-xs text-dash-text-muted hover:text-dash-text transition-colors"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FieldGroup className="gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <Field data-invalid={!!errors.fullName || undefined}>
              <FieldLabel className={labelClass}>Full Name</FieldLabel>
              <Input {...register("fullName")} className={inputClass} />
              {errors.fullName && (
                <FieldError>{errors.fullName.message}</FieldError>
              )}
            </Field>

            {/* Email */}
            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel className={labelClass}>Email Address</FieldLabel>
              <Input
                {...register("email")}
                type="email"
                className={inputClass}
              />
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Role (Disabled) */}
            <Field>
              <FieldLabel className={labelClass}>Role</FieldLabel>
              <div
                className={`${inputClass} rounded-lg h-10 flex items-center px-3 bg-dash-surface/50 opacity-60`}
              >
                <span className="text-sm text-dash-text">Administrator</span>
              </div>
            </Field>

            {/* Phone */}
            <Field data-invalid={!!errors.phone || undefined}>
              <FieldLabel className={labelClass}>Phone Number</FieldLabel>
              <Input {...register("phone")} type="tel" className={inputClass} />
              {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
            </Field>
          </div>
        </FieldGroup>

        {/* Submit Button */}
        <div className="flex items-center justify-end pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-dash-gold hover:bg-dash-gold/90 text-dash-text font-semibold min-w-[120px]"
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </section>
  );
}
