"use client";

import {
  MatchdayBookingProvider,
  useBooking,
} from "@/components/matchday-builder/booking-context";
import { StepProgress } from "@/components/matchday-builder/step-progress";
import { BookingSummary } from "@/components/matchday-builder/booking-summary";
import { SelectMatch } from "@/components/matchday-builder/select-match";
import { SelectHotel } from "@/components/matchday-builder/select-hotel";
import { AddExtras } from "@/components/matchday-builder/add-extras";
import { PaymentStep } from "@/components/matchday-builder/payment-step";

function StepContent() {
  const { currentStep } = useBooking();

  switch (currentStep) {
    case 1:
      return <SelectMatch />;
    case 2:
      return <SelectHotel />;
    case 3:
      return <AddExtras />;
    case 4:
      return <PaymentStep />;
    default:
      return null;
  }
}

function BuilderLayout() {
  return (
    <div className="min-h-screen bg-lp-bg">
      {/* Header */}
      <div className="bg-lp-bg-alt border-b border-lp-border">
        <div className="container-custom px-custom py-6">
          <h1 className="text-lp-text-heading text-[20px] lg:text-[24px] font-bold uppercase tracking-[2px] text-center mb-1">
            Build Your <span className="text-brand-gold-main">Matchday</span>{" "}
            Experience
          </h1>
          <p className="text-lp-text-subtle text-[13px] text-center mb-6">
            Select Match · Choose Hotel · Book Package
          </p>
          <StepProgress />
        </div>
      </div>

      {/* Content */}
      <div className="container-custom px-custom py-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left: Step Content */}
          <div className="flex-1 min-w-0">
            <StepContent />
          </div>

          {/* Right: Booking Summary */}
          <div className="w-full lg:w-[340px] shrink-0">
            <div className="lg:sticky lg:top-[100px]">
              <BookingSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BuilderClient() {
  return (
    <MatchdayBookingProvider>
      <BuilderLayout />
    </MatchdayBookingProvider>
  );
}
