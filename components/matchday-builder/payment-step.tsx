"use client";

import { useState } from "react";
import { useBooking, useBookingForm } from "./booking-context";
import { CreditCard, Lock, Check } from "lucide-react";

export function PaymentStep() {
  const { prevStep, total } = useBooking();
  const { setValue, watch, handleSubmit } = useBookingForm();
  const paymentMethod = watch("payment.paymentMethod") || "card";
  const guests = watch("payment.guests") || 1;
  const agreedToTerms = watch("payment.agreedToTerms");
  const cardName = watch("payment.cardName") || "";
  const cardNumber = watch("payment.cardNumber") || "";
  const expiry = watch("payment.expiry") || "";
  const cvc = watch("payment.cvc") || "";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleGuestsChange = (delta: number) => {
    const newGuests = Math.max(1, Math.min(10, guests + delta));
    setValue("payment.guests", newGuests, { shouldValidate: true });
  };

  // ----- SUBMISSION -----
  // Option A: Submit everything at once
  const onSubmitAll = async (
    data: ReturnType<typeof watch> extends infer T ? T : never,
  ) => {
    setIsSubmitting(true);
    try {
      // Replace with your API call:
      // await fetch("/api/bookings", { method: "POST", body: JSON.stringify(data) });
      // console.log("Booking submitted:", data);
      setIsComplete(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Option B: Submit per step (uncomment and use in individual step "Next" handlers)
  // async function submitStepData(stepKey: string, data: unknown) {
  //   await fetch(`/api/bookings/step/${stepKey}`, { method: "POST", body: JSON.stringify(data) });
  // }

  const isCardValid =
    paymentMethod === "paypal" ||
    (cardName.length > 0 &&
      cardNumber.replace(/\s/g, "").length === 16 &&
      expiry.length >= 4 &&
      cvc.length >= 3);

  const canSubmit = agreedToTerms === true && isCardValid && !isSubmitting;

  if (isComplete) {
    return (
      <div className="text-center py-16 space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-gold-main/20 flex items-center justify-center mx-auto">
          <Check className="size-8 text-brand-gold-main" />
        </div>
        <h2 className="text-lp-text-heading text-[24px] font-bold">
          Booking Confirmed!
        </h2>
        <p className="text-lp-text-muted text-[14px] max-w-md mx-auto">
          Your matchday experience has been booked successfully. You will
          receive a confirmation email with your booking details shortly.
        </p>
        <p className="text-brand-gold-main text-[14px] font-semibold">
          Booking Reference: GF-{Date.now().toString(36).toUpperCase()}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lp-text-heading text-[22px] lg:text-[28px] font-bold uppercase tracking-wide">
          Complete Payment
        </h2>
        <p className="text-lp-text-muted text-[14px] mt-1">
          Review your selections and complete your booking securely.
        </p>
      </div>

      {/* Guest Selector */}
      <div className="bg-lp-bg-card border border-lp-border rounded-[4px] p-4">
        <label className="text-lp-text-heading text-[13px] font-semibold uppercase tracking-wide block mb-3">
          Number of Guests
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleGuestsChange(-1)}
            className="w-10 h-10 rounded-[4px] border border-lp-border text-lp-text-heading flex items-center justify-center hover:border-brand-gold-main transition-colors text-[18px]"
          >
            −
          </button>
          <span className="text-lp-text-heading text-[20px] font-bold w-8 text-center">
            {guests}
          </span>
          <button
            type="button"
            onClick={() => handleGuestsChange(1)}
            className="w-10 h-10 rounded-[4px] border border-lp-border text-lp-text-heading flex items-center justify-center hover:border-brand-gold-main transition-colors text-[18px]"
          >
            +
          </button>
          <span className="text-lp-text-subtle text-[13px] ml-2">
            ({guests} guest{guests > 1 ? "s" : ""})
          </span>
        </div>
      </div>

      {/* Payment Method Tabs */}
      <div className="bg-lp-bg-card border border-lp-border rounded-[4px] overflow-hidden">
        <div className="flex border-b border-lp-border">
          {(["card", "paypal"] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setValue("payment.paymentMethod", method)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-[13px] font-semibold uppercase transition-colors ${
                paymentMethod === method
                  ? "text-brand-gold-main border-b-2 border-brand-gold-main"
                  : "text-lp-text-subtle hover:text-lp-text-muted"
              }`}
            >
              <CreditCard className="size-4" />
              {method === "card" ? "Pay by Card" : "PayPal"}
            </button>
          ))}
        </div>

        <div className="p-5">
          {paymentMethod === "card" ? (
            <div className="space-y-4">
              {/* Card Name */}
              <div>
                <label className="text-lp-text-heading text-[13px] font-medium block mb-1.5">
                  Name on Card
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setValue("payment.cardName", e.target.value)}
                  placeholder="Jonathan Doe"
                  className="w-full bg-form-input-bg border border-form-input-border rounded-[4px] px-3 py-2.5 text-form-text text-[14px] placeholder:text-form-placeholder focus:border-brand-gold-main focus:outline-none transition-colors"
                />
              </div>

              {/* Card Number */}
              <div>
                <label className="text-lp-text-heading text-[13px] font-medium block mb-1.5">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) =>
                    setValue(
                      "payment.cardNumber",
                      formatCardNumber(e.target.value),
                    )
                  }
                  placeholder="•••• •••• •••• 4242"
                  className="w-full bg-form-input-bg border border-form-input-border rounded-[4px] px-3 py-2.5 text-form-text text-[14px] placeholder:text-form-placeholder focus:border-brand-gold-main focus:outline-none transition-colors"
                />
              </div>

              {/* Expiry & CVC */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-lp-text-heading text-[13px] font-medium block mb-1.5">
                    Expiry
                  </label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) =>
                      setValue("payment.expiry", formatExpiry(e.target.value))
                    }
                    placeholder="MM/YY"
                    className="w-full bg-form-input-bg border border-form-input-border rounded-[4px] px-3 py-2.5 text-form-text text-[14px] placeholder:text-form-placeholder focus:border-brand-gold-main focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-lp-text-heading text-[13px] font-medium block mb-1.5">
                    CVC
                  </label>
                  <input
                    type="text"
                    value={cvc}
                    onChange={(e) =>
                      setValue(
                        "payment.cvc",
                        e.target.value.replace(/\D/g, "").slice(0, 4),
                      )
                    }
                    placeholder="•••"
                    className="w-full bg-form-input-bg border border-form-input-border rounded-[4px] px-3 py-2.5 text-form-text text-[14px] placeholder:text-form-placeholder focus:border-brand-gold-main focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-lp-text-muted text-[14px]">
                You will be redirected to PayPal to complete your payment
                securely.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Terms */}
      <div className="bg-lp-bg-card border border-lp-border rounded-[4px] p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreedToTerms === true}
            onChange={(e) =>
              setValue(
                "payment.agreedToTerms",
                e.target.checked ? true : (undefined as unknown as true),
                {
                  shouldValidate: true,
                },
              )
            }
            className="mt-0.5 accent-brand-gold-main w-4 h-4 shrink-0"
          />
          <span className="text-lp-text-muted text-[13px] leading-[20px]">
            I agree to the{" "}
            <span className="text-brand-gold-main font-medium">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="text-brand-gold-main font-medium">
              Cancellation Policy
            </span>
            . I understand that my booking is subject to availability and
            confirmation.
          </span>
        </label>
      </div>

      {/* Security Badge */}
      <div className="flex items-center justify-center gap-2 text-lp-text-subtle text-[12px]">
        <Lock className="size-3" />
        <span>Your payment is secured with 256-bit SSL encryption</span>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button type="button" onClick={prevStep} className="btn-outline">
          BACK
        </button>
        <button
          type="button"
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onClick={handleSubmit(onSubmitAll as any)}
          disabled={!canSubmit}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "PROCESSING..." : `COMPLETE BOOKING · €${total}`}
        </button>
      </div>
    </div>
  );
}
