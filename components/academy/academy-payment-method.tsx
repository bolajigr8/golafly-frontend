"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, Loader2, CheckCircle } from "lucide-react";
import { type Academy, AcademyService } from "@/services/academy";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AcademyApplyDialog from "./apply-dialog";

interface AcademyPaymentMethodProps {
  academy: Academy;
}

export default function AcademyPaymentMethod({
  academy,
}: AcademyPaymentMethodProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // We'll collect basics for the checkout session if needed,
  // though the API example was empty, usually name/email are good to have.
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    age: "",
    preferred_position: "striker",
  });

  const handlePayment = async () => {
    if (!agreedToTerms) return;

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        success_url: `${window.location.origin}/payment-success`,
        cancel_url: `${window.location.origin}/payment-cancelled`,
      };
      const response = await AcademyService.checkout(academy.id, payload);
      if (response.success && response.data.checkout_url) {
        toast.success("Redirecting to secure checkout...");
        window.location.href = response.data.checkout_url;
      } else {
        toast.error(response.message || "Failed to initiate checkout");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Checkout failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative w-full bg-lp-bg pb-[40px] sm:pb-[60px] lg:pb-[80px] pt-16 text-lp-text">
      <div className="container-custom px-custom">
        <div className="flex flex-col-reverse lg:flex-row gap-8">
          {/* Left Column - Form & Terms */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="backdrop-blur-md bg-surface-card border border-lp-border rounded-xl p-6 md:p-8">
              <h3 className="text-brand-gold text-lg font-bold uppercase mb-6 flex items-center gap-2">
                <Lock className="size-5" /> Secure Application
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-lp-text-muted text-[10px] uppercase tracking-widest block font-bold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.full_name}
                      onChange={(e) =>
                        setFormData({ ...formData, full_name: e.target.value })
                      }
                      className="w-full bg-surface-card border border-lp-border rounded-lg px-4 py-3 text-lp-text placeholder:text-lp-text-subtle focus:border-brand-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-lp-text-muted text-[10px] uppercase tracking-widest block font-bold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-surface-card border border-lp-border rounded-lg px-4 py-3 text-lp-text placeholder:text-lp-text-subtle focus:border-brand-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-lp-text-muted text-[10px] uppercase tracking-widest block font-bold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+234..."
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-surface-card border border-lp-border rounded-lg px-4 py-3 text-lp-text placeholder:text-lp-text-subtle focus:border-brand-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-lp-text-muted text-[10px] uppercase tracking-widest block font-bold">
                      Age
                    </label>
                    <input
                      type="number"
                      placeholder="18"
                      value={formData.age}
                      onChange={(e) =>
                        setFormData({ ...formData, age: e.target.value })
                      }
                      className="w-full bg-surface-card border border-lp-border rounded-lg px-4 py-3 text-lp-text placeholder:text-lp-text-subtle focus:border-brand-gold outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-lp-text-muted text-[10px] uppercase tracking-widest block font-bold">
                    Preferred Position
                  </label>
                  <Select
                    value={formData.preferred_position}
                    onValueChange={(value) =>
                      setFormData({ ...formData, preferred_position: value })
                    }
                  >
                    <SelectTrigger className="w-full bg-surface-card border border-lp-border rounded-lg px-4 py-3 text-lp-text focus:border-brand-gold outline-none">
                      <SelectValue placeholder="Select position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="striker">Striker / Forward</SelectItem>
                      <SelectItem value="midfielder">Midfielder</SelectItem>
                      <SelectItem value="defender">Defender</SelectItem>
                      <SelectItem value="goalkeeper">Goalkeeper</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4">
                  <p className="text-lp-text-subtle text-sm mb-4">
                    You will be redirected to Stripe&apos;s secure payment page
                    to complete your application.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="bg-surface-card border border-lp-border rounded-xl p-6 md:p-8">
              <h3 className="text-lp-text text-lg font-bold uppercase mb-4">
                Terms & Conditions
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-sm text-lp-text-muted">
                  <CheckCircle className="size-4 text-brand-gold shrink-0 mt-0.5" />
                  All application fees are non-refundable once processed.
                </li>
                <li className="flex items-start gap-3 text-sm text-lp-text-muted">
                  <CheckCircle className="size-4 text-brand-gold shrink-0 mt-0.5" />
                  Travel and personal insurance are the responsibility of the
                  applicant.
                </li>
              </ul>
              <div className="pt-4 border-t border-lp-border">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-lp-border bg-surface-card checked:bg-brand-gold checked:border-brand-gold transition-all"
                    />
                    <CheckCircle className="absolute left-0.5 top-0.5 size-4 text-background opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-sm font-medium text-lp-text-muted group-hover:text-lp-text transition-colors">
                    I have read and agree to the{" "}
                    <span className="text-brand-gold underline">
                      Terms & Conditions
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="sticky top-24 backdrop-blur-md bg-surface-card border border-lp-border rounded-xl p-6 md:p-8 space-y-6 shadow-2xl">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-lp-border">
                <Image
                  src={
                    academy.primary_image_url?.replace(
                      /^http:\/\/localhost\//,
                      "https://api.golafly.com/",
                    ) || "/placeholder-academy.png"
                  }
                  alt={academy.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h4 className="text-lp-text text-xl font-bold mb-1">
                  {academy.name}
                </h4>
                <p className="text-lp-text-muted text-sm">
                  {academy.city}, {academy.country_name} •{" "}
                  {academy.duration_label}
                </p>
              </div>

              <div className="pt-4 border-t border-lp-border flex justify-between items-baseline">
                <span className="text-lp-text-muted text-sm">Total Amount</span>
                <span className="text-brand-gold text-2xl font-bold">
                  {academy.price_currency}{" "}
                  {Number(academy.price_from).toLocaleString()}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  disabled={!agreedToTerms || isSubmitting}
                  onClick={handlePayment}
                  className="w-full bg-gradient-to-b from-[#d4af37] to-[#b8860b] text-black text-[16px] font-bold uppercase py-3.5 rounded-[4px] shadow-[0px_4px_10px_0px_rgba(212,175,55,0.3)] hover:from-[#e6c040] hover:to-[#c99a0e] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 className="size-6 animate-spin" />
                  ) : (
                    `PAY ${academy.price_currency} ${Number(academy.price_from).toLocaleString()}`
                  )}
                </button>

                <AcademyApplyDialog
                  academyName={academy.name}
                  academyId={academy.id}
                  triggerComponent={
                    <button className="w-full py-3.5 flex items-center justify-center bg-surface-card border border-lp-border text-lp-text-muted font-bold uppercase tracking-wider rounded-[4px] hover:bg-border-dark-alt hover:text-lp-text transition-all text-sm">
                      Apply without Payment
                    </button>
                  }
                />
              </div>

              <div className="flex flex-center justify-center gap-4 text-lp-text-subtle">
                <span className="text-xs font-bold uppercase tracking-widest">
                  Secure Checkout by Stripe
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
