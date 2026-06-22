"use client";

import { useBooking, useBookingForm } from "./booking-context";
import { mockExtras } from "@/lib/matchday-builder/mock-data";
import { Plane, Bus, Map, Trophy, Shirt, Check, Plus } from "lucide-react";

const EXTRA_ICONS: Record<string, React.ElementType> = {
  plane: Plane,
  bus: Bus,
  map: Map,
  trophy: Trophy,
  shirt: Shirt,
};

export function AddExtras() {
  const { nextStep, prevStep } = useBooking();
  const { setValue, watch } = useBookingForm();
  const selectedExtraIds = watch("extras.selectedExtraIds") || [];

  const toggleExtra = (extraId: string) => {
    const updated = selectedExtraIds.includes(extraId)
      ? selectedExtraIds.filter((id) => id !== extraId)
      : [...selectedExtraIds, extraId];
    setValue("extras.selectedExtraIds", updated, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lp-text-heading text-[22px] lg:text-[28px] font-bold uppercase tracking-wide">
          Add Extras
        </h2>
        <p className="text-lp-text-muted text-[14px] mt-1">
          Enhance your matchday experience with optional add-ons. You can skip
          this step if you prefer.
        </p>
      </div>

      {/* Extras Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockExtras.map((extra) => {
          const isSelected = selectedExtraIds.includes(extra.id);
          const Icon = EXTRA_ICONS[extra.icon] || Plane;

          return (
            <button
              type="button"
              key={extra.id}
              onClick={() => toggleExtra(extra.id)}
              className={`text-left bg-lp-bg-card border rounded-[4px] p-5 transition-all group ${
                isSelected
                  ? "border-brand-gold-main shadow-[0_0_0_1px_var(--brand-gold-main)]"
                  : "border-lp-border hover:border-brand-gold-main/50"
              }`}
            >
              {/* Icon & Name */}
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-[4px] flex items-center justify-center ${
                    isSelected ? "bg-brand-gold-main/20" : "bg-lp-bg-card-alt"
                  }`}
                >
                  <Icon
                    className={`size-5 ${
                      isSelected
                        ? "text-brand-gold-main"
                        : "text-lp-text-subtle"
                    }`}
                  />
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                    isSelected
                      ? "border-brand-gold-main bg-brand-gold-main"
                      : "border-lp-border"
                  }`}
                >
                  {isSelected ? (
                    <Check className="size-3 text-[#1a1a1a]" />
                  ) : (
                    <Plus className="size-3 text-lp-text-subtle" />
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <h4 className="text-lp-text-heading text-[14px] font-semibold mb-1">
                {extra.name}
              </h4>
              <p className="text-lp-text-muted text-[12px] leading-[18px] mb-3">
                {extra.description}
              </p>

              {/* Price */}
              <p className="text-brand-gold-main text-[18px] font-bold">
                €{extra.price}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Summary */}
      {selectedExtraIds.length > 0 && (
        <div className="bg-lp-bg-card border border-lp-border rounded-[4px] p-4">
          <p className="text-lp-text-heading text-[13px] font-semibold mb-2">
            {selectedExtraIds.length} extra
            {selectedExtraIds.length > 1 ? "s" : ""} selected
          </p>
          <div className="flex flex-wrap gap-2">
            {mockExtras
              .filter((e) => selectedExtraIds.includes(e.id))
              .map((extra) => (
                <span
                  key={extra.id}
                  className="inline-flex items-center gap-1 text-[12px] text-brand-gold-main bg-brand-gold-main/10 px-2 py-1 rounded-[2px]"
                >
                  {extra.name} · €{extra.price}
                </span>
              ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button type="button" onClick={prevStep} className="btn-outline">
          BACK
        </button>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={nextStep}
            className={
              selectedExtraIds.length === 0 ? "btn-outline" : "btn-primary"
            }
          >
            {selectedExtraIds.length === 0 ? "SKIP" : "NEXT: PAYMENT"}
          </button>
        </div>
      </div>
    </div>
  );
}
