"use client";

import { Check } from "lucide-react";
import { useBooking } from "./booking-context";
import type { BookingStep, StepInfo } from "@/lib/matchday-builder/types";

const STEPS: StepInfo[] = [
  { number: 1, label: "Select Match", fields: [] },
  { number: 2, label: "Select Hotel", fields: [] },
  { number: 3, label: "Add Extras", fields: [] },
  { number: 4, label: "Payment", fields: [] },
];

export function StepProgress() {
  const { currentStep, completedSteps, goToStep } = useBooking();

  return (
    <div className="w-full">
      {/* Desktop */}
      <div className="hidden sm:flex items-center justify-between relative">
        {STEPS.map((step, index) => {
          const isActive = currentStep === step.number;
          const isCompleted = completedSteps.has(step.number);
          const isClickable = isCompleted || step.number < currentStep;

          return (
            <div
              key={step.number}
              className="flex items-center flex-1 last:flex-none"
            >
              <button
                type="button"
                onClick={() => isClickable && goToStep(step.number)}
                disabled={!isClickable}
                className={`flex items-center gap-3 group ${
                  isClickable ? "cursor-pointer" : "cursor-default"
                }`}
              >
                {/* Circle */}
                <div
                  className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 transition-all ${
                    isCompleted
                      ? "bg-brand-gold-main text-[#1a1a1a]"
                      : isActive
                        ? "border-2 border-brand-gold-main text-brand-gold-main bg-transparent"
                        : "border border-lp-border text-lp-text-subtle bg-transparent"
                  }`}
                >
                  {isCompleted ? <Check className="size-4" /> : step.number}
                </div>

                {/* Label */}
                <span
                  className={`text-[13px] font-semibold uppercase tracking-wide whitespace-nowrap ${
                    isActive || isCompleted
                      ? "text-brand-gold-main"
                      : "text-lp-text-subtle"
                  }`}
                >
                  {step.label}
                </span>
              </button>

              {/* Connecting line */}
              {index < STEPS.length - 1 && (
                <div className="flex-1 mx-4">
                  <div
                    className={`h-[1px] w-full ${
                      completedSteps.has(step.number)
                        ? "bg-brand-gold-main"
                        : "bg-lp-border"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between mb-3">
          {STEPS.map((step, index) => {
            const isActive = currentStep === step.number;
            const isCompleted = completedSteps.has(step.number);

            return (
              <div
                key={step.number}
                className="flex items-center flex-1 last:flex-none"
              >
                <div
                  className={`w-[28px] h-[28px] rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                    isCompleted
                      ? "bg-brand-gold-main text-[#1a1a1a]"
                      : isActive
                        ? "border-2 border-brand-gold-main text-brand-gold-main"
                        : "border border-lp-border text-lp-text-subtle"
                  }`}
                >
                  {isCompleted ? <Check className="size-3" /> : step.number}
                </div>
                {index < STEPS.length - 1 && (
                  <div className="flex-1 mx-2">
                    <div
                      className={`h-[1px] w-full ${
                        isCompleted ? "bg-brand-gold-main" : "bg-lp-border"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="text-brand-gold-main text-[13px] font-semibold uppercase tracking-wide text-center">
          {STEPS.find((s) => s.number === currentStep)?.label}
        </p>
      </div>
    </div>
  );
}
