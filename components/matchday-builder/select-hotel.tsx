"use client";

import { useState, useMemo } from "react";
import { useBooking, useBookingForm } from "./booking-context";
import { mockHotels } from "@/lib/matchday-builder/mock-data";
import {
  Star,
  Coffee,
  Wifi,
  Bus,
  Dumbbell,
  Waves,
  Car,
  Eye,
  Sparkles,
  MapPin,
  Check,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import type { Hotel } from "@/lib/matchday-builder/types";

const AMENITY_ICONS: Record<string, React.ElementType> = {
  coffee: Coffee,
  wifi: Wifi,
  bus: Bus,
  dumbbell: Dumbbell,
  waves: Waves,
  car: Car,
  eye: Eye,
  sparkles: Sparkles,
};

const TAG_STYLES: Record<string, string> = {
  "Best Value":
    "bg-green-100 text-green-700 border-green-300 dark:bg-green-600/20 dark:text-green-400 dark:border-green-600/30",
  Popular:
    "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-600/20 dark:text-blue-400 dark:border-blue-600/30",
  "Premium Pick":
    "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-600/20 dark:text-amber-400 dark:border-amber-600/30",
};

function StarRatingFilter({
  selected,
  onToggle,
}: {
  selected: number[];
  onToggle: (star: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {[2, 3, 4, 5].map((star) => {
        const isActive = selected.includes(star);
        return (
          <button
            key={star}
            type="button"
            onClick={() => onToggle(star)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-[4px] border text-[13px] font-semibold transition-all ${
              isActive
                ? "border-brand-gold-main bg-brand-gold-main/10 text-brand-gold-main"
                : "border-lp-border bg-lp-bg-card text-lp-text-muted hover:border-brand-gold-main/50"
            }`}
          >
            {star} <Star className="size-3 fill-current" />
          </button>
        );
      })}
    </div>
  );
}

function HotelCard({
  hotel,
  nights,
  isSelected,
  onSelect,
}: {
  hotel: Hotel;
  nights: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const totalPrice = hotel.pricePerNight * nights;

  return (
    <div
      className={`bg-lp-bg-card border rounded-[4px] overflow-hidden transition-all ${
        isSelected
          ? "border-brand-gold-main shadow-[0_0_0_1px_var(--brand-gold-main)]"
          : "border-lp-border hover:border-brand-gold-main/40"
      }`}
    >
      {/* Image */}
      <div className="relative h-[160px] bg-lp-bg-card-alt overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-lp-bg/40" />
        {hotel.tag && (
          <span
            className={`absolute top-3 left-3 text-[10px] font-bold uppercase px-2 py-0.5 rounded-[2px] border ${
              TAG_STYLES[hotel.tag] || ""
            }`}
          >
            {hotel.tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Name & Stars */}
        <div>
          <h4 className="text-lp-text-heading text-[15px] font-bold">
            {hotel.name}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex">
              {Array.from({ length: hotel.stars }).map((_, i) => (
                <Star
                  key={i}
                  className="size-3 fill-brand-gold-main text-brand-gold-main"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Rating & Distance */}
        <div className="flex items-center gap-3 text-[12px]">
          <span className="bg-brand-gold-main/20 text-brand-gold-main font-bold px-1.5 py-0.5 rounded text-[11px]">
            {hotel.rating}/10
          </span>
          <span className="flex items-center gap-1 text-lp-text-muted">
            <MapPin className="size-3" /> {hotel.distanceToStadium}
          </span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2">
          {hotel.amenities.map((amenity) => {
            const Icon = AMENITY_ICONS[amenity.icon] || Sparkles;
            return (
              <span
                key={amenity.label}
                className="flex items-center gap-1 text-[11px] text-lp-text-muted"
              >
                <Icon className="size-3 text-lp-text-subtle" />
                {amenity.label}
              </span>
            );
          })}
        </div>

        {/* Price */}
        <div className="flex items-end justify-between pt-2 border-t border-lp-border">
          <div>
            <p className="text-lp-text-heading text-[18px] font-bold">
              €{hotel.pricePerNight}
              <span className="text-lp-text-subtle text-[12px] font-normal">
                {" "}
                / night
              </span>
            </p>
            <p className="text-lp-text-muted text-[12px]">
              €{totalPrice}{" "}
              <span className="text-lp-text-subtle">
                ({nights} Night{nights > 1 ? "s" : ""})
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onSelect}
            className="btn-primary text-[12px] !px-4 !py-2 !min-h-0 !min-w-0"
          >
            {isSelected ? (
              <span className="flex items-center gap-1">
                <Check className="size-3" /> Selected
              </span>
            ) : (
              "Select Hotel"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SelectHotel() {
  const { nextStep, prevStep } = useBooking();
  const { setValue, watch } = useBookingForm();
  const selectedHotelId = watch("hotel.selectedHotelId");
  const nights = watch("hotel.nights") || 2;

  const [starFilter, setStarFilter] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 350]);

  const toggleStar = (star: number) => {
    setStarFilter((prev) =>
      prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star],
    );
  };

  const filteredHotels = useMemo(() => {
    return mockHotels.filter((hotel) => {
      if (starFilter.length > 0 && !starFilter.includes(hotel.stars))
        return false;
      if (
        hotel.pricePerNight < priceRange[0] ||
        hotel.pricePerNight > priceRange[1]
      )
        return false;
      return true;
    });
  }, [starFilter, priceRange]);

  const handleSelectHotel = (hotelId: string) => {
    setValue("hotel.selectedHotelId", hotelId, { shouldValidate: true });
  };

  const handleNightsChange = (delta: number) => {
    const newNights = Math.max(1, Math.min(14, nights + delta));
    setValue("hotel.nights", newNights, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lp-text-heading text-[22px] lg:text-[28px] font-bold uppercase tracking-wide">
          Select Your Hotel
        </h2>
        <p className="text-lp-text-muted text-[14px] mt-1">
          Choose your preferred hotel near the stadium. Filter by star rating
          and price.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-lp-bg-card border border-lp-border rounded-[4px] p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Star Rating */}
          <div className="space-y-2">
            <label className="text-lp-text-heading text-[12px] font-semibold uppercase tracking-wide">
              Star Rating
            </label>
            <StarRatingFilter selected={starFilter} onToggle={toggleStar} />
          </div>

          {/* Nights */}
          <div className="space-y-2 sm:ml-auto">
            <label className="text-lp-text-heading text-[12px] font-semibold uppercase tracking-wide">
              Nights
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleNightsChange(-1)}
                className="w-8 h-8 rounded-[4px] border border-lp-border text-lp-text-heading flex items-center justify-center hover:border-brand-gold-main transition-colors"
              >
                −
              </button>
              <span className="text-lp-text-heading text-[16px] font-bold w-6 text-center">
                {nights}
              </span>
              <button
                type="button"
                onClick={() => handleNightsChange(1)}
                className="w-8 h-8 rounded-[4px] border border-lp-border text-lp-text-heading flex items-center justify-center hover:border-brand-gold-main transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-lp-text-heading text-[12px] font-semibold uppercase tracking-wide">
              Budget Range
            </label>
            <span className="text-lp-text-muted text-[12px]">
              €{priceRange[0]} – €{priceRange[1]}/night
            </span>
          </div>
          <Slider
            min={50}
            max={350}
            step={10}
            value={priceRange}
            onValueChange={(val) => setPriceRange(val as [number, number])}
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-lp-text-heading text-[14px] font-semibold uppercase">
          Available Hotels{" "}
          <span className="text-lp-text-subtle font-normal">
            ({filteredHotels.length} found)
          </span>
        </p>
      </div>

      {/* Hotel Grid */}
      {filteredHotels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              nights={nights}
              isSelected={selectedHotelId === hotel.id}
              onSelect={() => handleSelectHotel(hotel.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lp-text-subtle text-[14px]">
            No hotels match your filters. Try adjusting the star rating or price
            range.
          </p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button type="button" onClick={prevStep} className="btn-outline">
          BACK
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={!selectedHotelId}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          NEXT: ADD EXTRAS
        </button>
      </div>
    </div>
  );
}
