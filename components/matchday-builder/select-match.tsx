"use client";

import { useBooking, useBookingForm } from "./booking-context";
import { mockMatches } from "@/lib/matchday-builder/mock-data";
import { MapPin, Calendar, Clock, Check } from "lucide-react";

export function SelectMatch() {
  const { nextStep } = useBooking();
  const { setValue, watch } = useBookingForm();
  const selectedMatchId = watch("match.selectedMatchId");
  const selectedTicketId = watch("match.selectedTicketCategoryId");

  const handleSelectMatch = (matchId: string) => {
    setValue("match.selectedMatchId", matchId, { shouldValidate: true });
    setValue("match.selectedTicketCategoryId", "", { shouldValidate: false });
  };

  const handleSelectTicket = (ticketId: string) => {
    setValue("match.selectedTicketCategoryId", ticketId, {
      shouldValidate: true,
    });
  };

  const selectedMatch = mockMatches.find((m) => m.id === selectedMatchId);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lp-text-heading text-[22px] lg:text-[28px] font-bold uppercase tracking-wide">
          Select Your Match
        </h2>
        <p className="text-lp-text-muted text-[14px] mt-1">
          Choose from upcoming football matches and pick your preferred ticket
          category.
        </p>
      </div>

      {/* Match Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockMatches.map((match) => {
          const isSelected = selectedMatchId === match.id;
          const matchDate = new Date(match.date);

          return (
            <button
              type="button"
              key={match.id}
              onClick={() => handleSelectMatch(match.id)}
              className={`text-left bg-lp-bg-card border rounded-[4px] p-4 transition-all ${
                isSelected
                  ? "border-brand-gold-main shadow-[0_0_0_1px_var(--brand-gold-main)]"
                  : "border-lp-border hover:border-brand-gold-main/50"
              }`}
            >
              {/* Teams */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-lp-bg-card-alt flex items-center justify-center">
                  <span className="text-[10px] font-bold text-lp-text-heading">
                    {match.homeTeam.slice(0, 3).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-lp-text-heading text-[15px] font-bold">
                    {match.homeTeam} vs {match.awayTeam}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-lp-bg-card-alt flex items-center justify-center">
                  <span className="text-[10px] font-bold text-lp-text-heading">
                    {match.awayTeam.slice(0, 3).toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Match Details */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-lp-text-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3 text-brand-gold-main" />
                  {match.stadium} · {match.city}, {match.country}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-3 text-brand-gold-main" />
                  {matchDate.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3 text-brand-gold-main" />
                  {match.time}
                </span>
              </div>

              {/* Selected indicator */}
              {isSelected && (
                <div className="mt-2 flex items-center gap-1 text-brand-gold-main text-[12px] font-semibold">
                  <Check className="size-3" /> Selected
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Ticket Categories */}
      {selectedMatch && (
        <div className="space-y-3">
          <h3 className="text-lp-text-heading text-[16px] font-semibold uppercase tracking-wide">
            Choose Your Ticket
          </h3>
          <div className="space-y-2">
            {selectedMatch.ticketCategories.map((ticket) => {
              const isSelected = selectedTicketId === ticket.id;
              return (
                <button
                  type="button"
                  key={ticket.id}
                  onClick={() =>
                    ticket.available && handleSelectTicket(ticket.id)
                  }
                  disabled={!ticket.available}
                  className={`w-full flex items-center justify-between p-4 rounded-[4px] border transition-all text-left ${
                    isSelected
                      ? "border-brand-gold-main bg-brand-gold-main/10"
                      : ticket.available
                        ? "border-lp-border bg-lp-bg-card hover:border-brand-gold-main/50"
                        : "border-lp-border bg-lp-bg-card opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "border-brand-gold-main bg-brand-gold-main"
                          : "border-lp-border"
                      }`}
                    >
                      {isSelected && (
                        <Check className="size-3 text-[#1a1a1a]" />
                      )}
                    </div>
                    <div>
                      <p className="text-lp-text-heading text-[14px] font-medium">
                        {ticket.name}
                      </p>
                      {!ticket.available && (
                        <p className="text-lp-text-subtle text-[12px]">
                          Sold Out
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-brand-gold-main text-[18px] font-bold">
                    €{ticket.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Next Button */}
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={nextStep}
          disabled={!selectedMatchId || !selectedTicketId}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          NEXT: SELECT HOTEL
        </button>
      </div>
    </div>
  );
}
