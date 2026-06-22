"use client";

import { useBooking, useBookingForm } from "./booking-context";
import {
  mockMatches,
  mockHotels,
  mockExtras,
} from "@/lib/matchday-builder/mock-data";
import {
  MapPin,
  Calendar,
  Ticket,
  Building2,
  Sparkles,
  CreditCard,
  Pencil,
} from "lucide-react";

export function BookingSummary() {
  const { subtotal, serviceFee, total, currentStep, goToStep } = useBooking();
  const { watch } = useBookingForm();
  const formValues = watch();

  const selectedMatch = mockMatches.find(
    (m) => m.id === formValues.match.selectedMatchId,
  );
  const selectedTicket = selectedMatch?.ticketCategories.find(
    (t) => t.id === formValues.match.selectedTicketCategoryId,
  );
  const selectedHotel = mockHotels.find(
    (h) => h.id === formValues.hotel.selectedHotelId,
  );
  const selectedExtras = mockExtras.filter((e) =>
    formValues.extras.selectedExtraIds.includes(e.id),
  );
  const nights = formValues.hotel.nights || 2;
  const guests = formValues.payment.guests || 1;

  const hasAnySelection = selectedMatch || selectedHotel;

  return (
    <div className="bg-lp-bg-card border border-lp-border rounded-[4px] overflow-hidden">
      {/* Header */}
      <div className="bg-brand-gold-main px-5 py-3">
        <h3 className="text-[#1a1a1a] text-[15px] font-bold uppercase tracking-wide">
          Booking Summary
        </h3>
      </div>

      <div className="p-5 space-y-4">
        {!hasAnySelection && (
          <p className="text-lp-text-subtle text-[13px] text-center py-4">
            Start building your matchday experience by selecting a match.
          </p>
        )}

        {/* Match */}
        {selectedMatch && (
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ticket className="size-4 text-brand-gold-main shrink-0" />
                <span className="text-lp-text-heading text-[13px] font-semibold uppercase">
                  Match Ticket
                </span>
              </div>
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="text-brand-gold-main hover:underline text-[12px] flex items-center gap-1"
                >
                  <Pencil className="size-3" /> Edit
                </button>
              )}
            </div>
            <p className="text-lp-text text-[13px] pl-6">
              {selectedMatch.homeTeam} vs {selectedMatch.awayTeam}
            </p>
            <div className="flex items-center gap-2 pl-6">
              <Calendar className="size-3 text-lp-text-subtle" />
              <span className="text-lp-text-subtle text-[12px]">
                {new Date(selectedMatch.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}{" "}
                · {selectedMatch.time}
              </span>
            </div>
            {selectedTicket && (
              <div className="flex justify-between pl-6 pt-1">
                <span className="text-lp-text-muted text-[12px]">
                  {selectedTicket.name}
                </span>
                <span className="text-lp-text-heading text-[13px] font-semibold">
                  €{selectedTicket.price}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Hotel */}
        {selectedHotel && (
          <>
            <div className="h-[1px] bg-lp-border" />
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="size-4 text-brand-gold-main shrink-0" />
                  <span className="text-lp-text-heading text-[13px] font-semibold uppercase">
                    Hotel
                  </span>
                </div>
                {currentStep > 2 && (
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="text-brand-gold-main hover:underline text-[12px] flex items-center gap-1"
                  >
                    <Pencil className="size-3" /> Edit
                  </button>
                )}
              </div>
              <p className="text-lp-text text-[13px] pl-6">
                {selectedHotel.stars}★ {selectedHotel.name}
              </p>
              <div className="flex justify-between pl-6">
                <span className="text-lp-text-muted text-[12px]">
                  €{selectedHotel.pricePerNight} x {nights} Night
                  {nights > 1 ? "s" : ""}
                </span>
                <span className="text-lp-text-heading text-[13px] font-semibold">
                  €{selectedHotel.pricePerNight * nights}
                </span>
              </div>
            </div>
          </>
        )}

        {/* Extras */}
        {selectedExtras.length > 0 && (
          <>
            <div className="h-[1px] bg-lp-border" />
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-brand-gold-main shrink-0" />
                  <span className="text-lp-text-heading text-[13px] font-semibold uppercase">
                    Extras
                  </span>
                </div>
                {currentStep > 3 && (
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="text-brand-gold-main hover:underline text-[12px] flex items-center gap-1"
                  >
                    <Pencil className="size-3" /> Edit
                  </button>
                )}
              </div>
              {selectedExtras.map((extra) => (
                <div key={extra.id} className="flex justify-between pl-6">
                  <span className="text-lp-text-muted text-[12px]">
                    {extra.name}
                  </span>
                  <span className="text-lp-text-heading text-[13px] font-semibold">
                    €{extra.price}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Price Breakdown */}
        {hasAnySelection && (
          <>
            <div className="h-[1px] bg-lp-border" />
            <div className="space-y-2">
              {guests > 1 && (
                <div className="flex justify-between">
                  <span className="text-lp-text-muted text-[12px]">Guests</span>
                  <span className="text-lp-text text-[13px]">{guests}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-lp-text-muted text-[12px]">Subtotal</span>
                <span className="text-lp-text text-[13px]">€{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-lp-text-muted text-[12px]">
                  Service Fee
                </span>
                <span className="text-lp-text text-[13px]">€{serviceFee}</span>
              </div>
              <div className="h-[1px] bg-lp-border" />
              <div className="flex justify-between">
                <span className="text-lp-text-heading text-[15px] font-bold">
                  Total
                </span>
                <span className="text-brand-gold-main text-[20px] font-bold">
                  €{total}
                </span>
              </div>
            </div>
          </>
        )}

        {/* Payment icons */}
        {hasAnySelection && (
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-center gap-1 text-lp-text-subtle text-[11px]">
              <CreditCard className="size-3" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <span className="text-[11px] font-bold text-lp-text-subtle border border-lp-border rounded px-2 py-0.5">
                VISA
              </span>
              <span className="text-[11px] font-bold text-lp-text-subtle border border-lp-border rounded px-2 py-0.5">
                MC
              </span>
              <span className="text-[11px] font-bold text-lp-text-subtle border border-lp-border rounded px-2 py-0.5">
                PayPal
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
