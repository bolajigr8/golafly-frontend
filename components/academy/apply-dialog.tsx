"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  User,
  Mail,
  Phone,
  Calendar,
  Target,
  Loader2,
} from "lucide-react";
import CustomDialog from "@/components/shared/CustomDialog";
import { AcademyService } from "@/services/academy";
import { toast } from "sonner";

interface AcademyApplyDialogProps {
  academyName: string;
  academyId: number;
  triggerComponent: React.ReactNode;
}

export default function AcademyApplyDialog({
  academyName,
  academyId,
  triggerComponent,
}: AcademyApplyDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    age: "",
    preferred_position: "striker",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await AcademyService.apply(academyId, {
        ...formData,
        age: Number(formData.age),
      });

      if (response.success) {
        setSuccess(true);
        toast.success(response.message || "Application submitted successfully");

        // Auto reset and close
        setTimeout(() => {
          setSuccess(false);
          setIsOpen(false);
          setFormData({
            full_name: "",
            email: "",
            phone: "",
            age: "",
            preferred_position: "Forward",
          });
        }, 3000);
      } else {
        toast.error(response.message || "Failed to submit application");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <CustomDialog
      open={isOpen}
      onOpenChange={setIsOpen}
      triggerComponent={triggerComponent}
      title={""}
      contentClassName="max-w-md p-0 overflow-hidden bg-dash-surface border border-dash-border"
    >
      <div className="p-6 md:p-8 text-dash-text">
        {success ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-dash-gold" />
            <h3 className="text-xl font-bold text-dash-text uppercase tracking-wide">
              Application Submitted!
            </h3>
            <p className="text-dash-text-muted text-sm">
              Your application for{" "}
              <span className="font-bold">{academyName}</span> has been sent.
              Our team will contact you within 24-48 hours.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center text-center space-y-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-dash-gold/10 border border-dash-gold/30 flex items-center justify-center mb-1">
                <Target className="w-6 h-6 text-dash-gold" />
              </div>
              <h3 className="text-xl font-bold text-dash-text uppercase tracking-wide">
                Academy Entry Form
              </h3>
              <p className="text-dash-text-muted text-sm">
                Apply for your spot at{" "}
                <span className="text-dash-gold font-semibold">
                  {academyName}
                </span>
                .
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-dash-text-muted uppercase tracking-wider flex items-center gap-2">
                  <User className="size-3" /> Full Name
                </label>
                <input
                  name="full_name"
                  type="text"
                  required
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-dash-bg border border-dash-border rounded px-4 py-2.5 text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-dash-text-muted uppercase tracking-wider flex items-center gap-2">
                  <Mail className="size-3" /> Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-dash-bg border border-dash-border rounded px-4 py-2.5 text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-dash-text-muted uppercase tracking-wider flex items-center gap-2">
                    <Phone className="size-3" /> Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+34..."
                    className="w-full bg-dash-bg border border-dash-border rounded px-4 py-2.5 text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none transition-colors"
                  />
                </div>

                {/* Age */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-dash-text-muted uppercase tracking-wider flex items-center gap-2">
                    <Calendar className="size-3" /> Age
                  </label>
                  <input
                    name="age"
                    type="number"
                    required
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="17"
                    className="w-full bg-dash-bg border border-dash-border rounded px-4 py-2.5 text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Position */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-dash-text-muted uppercase tracking-wider flex items-center gap-2">
                  <Target className="size-3" /> Preferred Position
                </label>
                <select
                  name="preferred_position"
                  value={formData.preferred_position}
                  onChange={handleChange}
                  className="w-full bg-dash-bg border border-dash-border rounded px-4 py-2.5 text-dash-text focus:border-dash-gold outline-none appearance-none cursor-pointer"
                >
                  <option value="striker" className="bg-dash-bg">
                    Striker / Forward
                  </option>
                  <option value="midfielder" className="bg-dash-bg">
                    Midfielder
                  </option>
                  <option value="defender" className="bg-dash-bg">
                    Defender
                  </option>
                  <option value="goalkeeper" className="bg-dash-bg">
                    Goalkeeper
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 flex items-center justify-center bg-dash-gold text-dash-bg font-bold tracking-[1px] rounded transition-all hover:bg-dash-gold/90 disabled:opacity-50 mt-4"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2 uppercase">
                    <Loader2 className="size-4 animate-spin" />
                    Processing...
                  </div>
                ) : (
                  "SUBMIT APPLICATION"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </CustomDialog>
  );
}
