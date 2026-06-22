"use client";

import { useState } from "react";
import Image from "next/image";
import { CreditCard, Lock } from "lucide-react";
import type { Venue } from "@/lib/venues-data";

interface PaymentMethodProps {
  venue: Venue;
}

export default function PaymentMethod({ venue }: PaymentMethodProps) {
  const [activeTab, setActiveTab] = useState<"card" | "paypal">("card");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [guests, setGuests] = useState(2);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const totalCost = venue.costNumeric * guests;

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  return (
    <section className="relative w-full bg-lp-bg pb-[60px] lg:pb-[80px]">
      <div className="container-custom px-custom">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column - Payment & Terms */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Guest selector */}
            <div className="flex items-center gap-4">
              <span className="text-lp-text-muted text-[14px]">Guests:</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-8 h-8 rounded border border-lp-border bg-lp-bg-card text-lp-text-heading flex items-center justify-center hover:border-brand-gold-main transition-colors"
                >
                  −
                </button>
                <span className="text-lp-text-heading text-[16px] font-medium w-6 text-center">
                  {guests}
                </span>
                <button
                  onClick={() => setGuests(Math.min(10, guests + 1))}
                  className="w-8 h-8 rounded border border-lp-border bg-lp-bg-card text-lp-text-heading flex items-center justify-center hover:border-brand-gold-main transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Payment Method Card */}
            <div className="dark-section backdrop-blur-[5px] bg-[rgba(20,20,20,0.9)] border border-brand-gold-main rounded-[6px] p-5 lg:p-[25px]">
              <h3 className="text-brand-gold-main text-[16px] lg:text-[18px] font-bold uppercase mb-4">
                Payment Method
              </h3>

              {/* Tabs */}
              <div className="flex border-b border-lp-border-strong mb-4">
                <button
                  onClick={() => setActiveTab("card")}
                  className={`px-5 py-2.5 text-[14px] border-b-2 transition-colors ${
                    activeTab === "card"
                      ? "text-brand-gold-main border-brand-gold-main"
                      : "text-lp-text-subtle border-transparent hover:text-lp-text-muted"
                  }`}
                >
                  Pay by Card
                </button>
                <button
                  onClick={() => setActiveTab("paypal")}
                  className={`px-5 py-2.5 text-[14px] border-b-2 transition-colors ${
                    activeTab === "paypal"
                      ? "text-brand-gold-main border-brand-gold-main"
                      : "text-lp-text-subtle border-transparent hover:text-lp-text-muted"
                  }`}
                >
                  PayPal
                </button>
              </div>

              {activeTab === "card" ? (
                <div className="space-y-4">
                  {/* Name on Card */}
                  <div>
                    <label className="text-lp-text-muted text-[12px] block mb-1.5">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Jonathan Doe"
                      className="w-full bg-[rgba(255,255,255,0.05)] border border-lp-border rounded-[4px] px-3 py-2.5 text-lp-text-heading text-[14px] placeholder:text-lp-text-subtle focus:border-brand-gold-main focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="text-lp-text-muted text-[12px] block mb-1.5">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        placeholder="•••• •••• •••• 4242"
                        className="w-full bg-[rgba(255,255,255,0.05)] border border-lp-border rounded-[4px] px-3 py-2.5 text-lp-text-heading text-[14px] placeholder:text-lp-text-subtle focus:border-brand-gold-main focus:outline-none transition-colors"
                      />
                      <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-lp-text-subtle" />
                    </div>
                  </div>

                  {/* Expiry + CVC */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-lp-text-muted text-[12px] block mb-1.5">
                        Expiration (MM/YY)
                      </label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) =>
                          setExpiry(formatExpiry(e.target.value))
                        }
                        placeholder="12/28"
                        className="w-full bg-[rgba(255,255,255,0.05)] border border-lp-border rounded-[4px] px-3 py-2.5 text-lp-text-heading text-[14px] placeholder:text-lp-text-subtle focus:border-brand-gold-main focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="w-[80px]">
                      <label className="text-lp-text-muted text-[12px] block mb-1.5">
                        CVC
                      </label>
                      <input
                        type="text"
                        value={cvc}
                        onChange={(e) =>
                          setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder="•••"
                        className="w-full bg-[rgba(255,255,255,0.05)] border border-lp-border rounded-[4px] px-3 py-2.5 text-lp-text-heading text-[14px] placeholder:text-lp-text-subtle focus:border-brand-gold-main focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-lp-text-muted text-[14px] mb-4">
                    You will be redirected to PayPal to complete your payment.
                  </p>
                  <div className="inline-flex items-center gap-2 bg-[#ffc439] rounded-[4px] px-6 py-3">
                    <span className="text-[#003087] text-[16px] font-bold">
                      PayPal
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Terms & Conditions Card */}
            <div className="bg-[#e9dcc6] border border-[#d4c5b0] rounded-[6px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.3)] p-5 lg:p-[25px]">
              <h3 className="text-[#4a3b32] text-[16px] lg:text-[18px] font-bold uppercase mb-3">
                Terms &amp; Conditions
              </h3>

              <div className="space-y-3 mb-4">
                {venue.terms.map((term, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      className="shrink-0 mt-0.5"
                    >
                      <path
                        d="M10.5 3.5L5 9L2.5 6.5"
                        stroke="#5c4d44"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[#5c4d44] text-[13px] leading-[1.5]">
                      {term}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[rgba(0,0,0,0.1)] pt-4">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="w-[18px] h-[18px] accent-[#3e2723] rounded"
                  />
                  <span className="text-[#3e2723] text-[13px] font-bold">
                    I have read and agree to the Terms &amp; Conditions
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:w-[400px]">
            <div className="dark-section backdrop-blur-[5px] bg-[rgba(20,20,20,0.9)] border border-brand-gold-main rounded-[6px] p-6 lg:sticky lg:top-[100px]">
              {/* Gallery Images */}
              <div className="grid grid-cols-2 gap-1 rounded-[4px] overflow-hidden mb-4">
                {venue.galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative w-full h-[80px] overflow-hidden"
                  >
                    <Image
                      src={img}
                      alt={`${venue.name} view ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Tour Name */}
              <h4 className="text-lp-text-heading text-[16px] uppercase mb-1">
                {venue.name}
              </h4>

              {/* Dates */}
              <p className="text-lp-text-muted text-[14px] mb-1">
                {venue.tourDates}
              </p>

              {/* Guests */}
              <div className="flex items-center gap-1.5 mb-4">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="text-lp-text-muted"
                >
                  <path
                    d="M7 7C8.65685 7 10 5.65685 10 4C10 2.34315 8.65685 1 7 1C5.34315 1 4 2.34315 4 4C4 5.65685 5.34315 7 7 7Z"
                    stroke="#aaa"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M12 13C12 10.2386 9.76142 8 7 8C4.23858 8 2 10.2386 2 13"
                    stroke="#aaa"
                    strokeWidth="1.2"
                  />
                </svg>
                <span className="text-lp-text-muted text-[14px]">
                  {guests} {guests === 1 ? "Adult" : "Adults"}
                </span>
              </div>

              {/* Total */}
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-lp-text-heading text-[20px] font-medium">
                  Total {venue.currency} {totalCost.toLocaleString()}
                </span>
                <span className="text-lp-text-muted text-[14px]">
                  {venue.currency === "NGN" ? "" : venue.currency}
                </span>
              </div>

              {/* Pay Button */}
              <button
                disabled={!agreedToTerms}
                className="w-full bg-gradient-to-b from-[#d4af37] to-[#b8860b] text-black text-[16px] font-bold uppercase py-3.5 rounded-[4px] shadow-[0px_4px_10px_0px_rgba(212,175,55,0.3)] hover:from-[#e6c040] hover:to-[#c99a0e] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                PAY {venue.currency} {totalCost.toLocaleString()} {venue.currency === "NGN" ? "" : venue.currency}
              </button>

              {/* Payment Logos */}
              {/* <div className="flex items-center justify-center gap-3 bg-[#eaddcf] rounded-[4px] p-2 mt-3">
                <span className="text-[#1a1a55] text-[16px] font-black">
                  VISA
                </span>
                <div className="w-6 h-4 bg-red-600 rounded-[2px]" />
                <span className="text-[#003087] text-[16px] font-bold">
                  PayPal
                </span>
              </div> */}

              {/* Secure Payment */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <Lock className="w-[11px] h-[11px] text-lp-text-muted" />
                <span className="text-lp-text-muted text-[11px] uppercase tracking-[0.5px]">
                  Payment is secure and encrypted
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
