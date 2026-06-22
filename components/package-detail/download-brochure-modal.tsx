"use client";

import { useState } from "react";
import { CheckCircle2, DownloadCloud } from "lucide-react";
import CustomDialog from "@/components/shared/CustomDialog";
import { ProgramsService } from "@/services/programs";
import { toast } from "sonner";

interface DownloadBrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageName: string;
  programId?: number;
  triggerComponent?: React.ReactNode;
}

export default function DownloadBrochureModal({
  isOpen,
  onClose,
  packageName,
  programId,
  triggerComponent,
}: DownloadBrochureModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (!programId) {
        throw new Error("Missing program id for brochure request");
      }

      await ProgramsService.sendProgramBrochure(programId, {
        full_name: name,
        email,
      });

      setSuccess(true);
    } catch (err: any) {
      console.error("Brochure request failed", err);
      const errorMessage = err.response?.data?.message || "Could not send brochure";
      toast.error(errorMessage, {
        description: "Please try again in a moment.",
        position: "bottom-right",
      });
    } finally {
      setIsSubmitting(false);
    }

    setTimeout(() => {
      setSuccess(false);
      setName("");
      setEmail("");
      onClose();
    }, 3000);
  };

  return (
    <CustomDialog
      open={isOpen}
      showTrigger={false}
      onOpenChange={(open) => !open && onClose()}
      triggerComponent={triggerComponent}
      contentClassName="max-w-md p-0 overflow-hidden bg-lp-bg-card border border-lp-border"
    >
      <div className="p-6 md:p-8">
        {success ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-brand-gold-main" />
            <h3 className="text-xl font-bold text-lp-text-heading uppercase tracking-wide">
              Brochure Sent!
            </h3>
            <p className="text-lp-text-muted text-sm">
              We&apos;ve sent the {packageName} program brochure to{" "}
              <span className="text-lp-text-heading font-medium">{email}</span>.
              Please check your inbox.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center text-center space-y-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-lp-bg-card border border-brand-gold-main/30 flex items-center justify-center mb-2">
                <DownloadCloud className="w-6 h-6 text-brand-gold-main" />
              </div>
              <h3 className="text-xl font-bold text-lp-text-heading uppercase tracking-wide">
                Download Brochure
              </h3>
              <p className="text-lp-text-muted text-sm">
                Enter your details to receive the full program information for{" "}
                {packageName} directly to your email.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-lp-text-subtle uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-lp-bg border border-lp-border-strong rounded px-4 py-2.5 text-lp-text placeholder:text-lp-text-subtle focus:border-brand-gold-main outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-lp-text-subtle uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-lp-bg border border-lp-border-strong rounded px-4 py-2.5 text-lp-text placeholder:text-lp-text-subtle focus:border-brand-gold-main outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary mt-4 w-full disabled:opacity-50"
              >
                {isSubmitting ? "SENDING..." : "GET BROCHURE NOW"}
              </button>
            </form>
          </>
        )}
      </div>
    </CustomDialog>
  );
}
