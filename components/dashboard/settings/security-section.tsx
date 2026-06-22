"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { securitySchema, type SecurityFormValues } from "@/schema/settings";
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

const inputClass =
  "bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus:ring-dash-gold/40 focus:border-dash-gold/60";

const labelClass =
  "text-dash-text-muted text-xs uppercase tracking-wider font-semibold";

export function SecuritySection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SecurityFormValues>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: SecurityFormValues) {
    setIsSubmitting(true);
    try {
      const response = await AuthService.updateAdminPassword({
        current_password: data.currentPassword,
        password: data.newPassword,
        password_confirmation: data.confirmPassword,
      });

      if (response.success) {
        toast.success(response.message || "Password updated successfully");
        reset();
      } else {
        toast.error(response.message || "Failed to update password");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "An error occurred while updating password");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-dash-surface border border-dash-border rounded-xl p-6 flex flex-col gap-5">
      <h2 className={labelClass}>Security</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FieldGroup className="gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Current Password */}
            <Field data-invalid={!!errors.currentPassword || undefined}>
              <FieldLabel className={labelClass}>Current Password</FieldLabel>
              <Input
                {...register("currentPassword")}
                type="password"
                placeholder="••••••••••••"
                className={inputClass}
              />
              {errors.currentPassword && (
                <FieldError>{errors.currentPassword.message}</FieldError>
              )}
            </Field>

            {/* New Password */}
            <Field data-invalid={!!errors.newPassword || undefined}>
              <FieldLabel className={labelClass}>New Password</FieldLabel>
              <Input
                {...register("newPassword")}
                type="password"
                placeholder="••••••••••••"
                className={inputClass}
              />
              {errors.newPassword && (
                <FieldError>{errors.newPassword.message}</FieldError>
              )}
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Confirm Password */}
            <Field data-invalid={!!errors.confirmPassword || undefined}>
              <FieldLabel className={labelClass}>Confirm Password</FieldLabel>
              <Input
                {...register("confirmPassword")}
                type="password"
                placeholder="••••••••••••"
                className={inputClass}
              />
              {errors.confirmPassword && (
                <FieldError>{errors.confirmPassword.message}</FieldError>
              )}
            </Field>

            <div className="flex items-end">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-dash-gold hover:bg-dash-gold/90 text-dash-text font-semibold w-full sm:w-auto min-w-[150px]"
              >
                {isSubmitting ? "Updating..." : "Update Password"}
              </Button>
            </div>
          </div>
        </FieldGroup>
      </form>
    </section>
  );
}
