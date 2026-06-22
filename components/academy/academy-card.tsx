"use client";

import Image from "next/image";
import Link from "next/link";
import { type Academy } from "@/services/academy";

interface AcademyCardProps {
  academy: Academy;
}

const COUNTRY_FLAGS: Record<string, string> = {
  ES: "linear-gradient(rgb(198, 11, 30) 33%, rgb(255, 196, 0) 33%, rgb(255, 196, 0) 66%, rgb(198, 11, 30) 66%)",
  PT: "linear-gradient(90deg, rgb(0, 102, 0) 40%, rgb(255, 0, 0) 40%)",
  IT: "linear-gradient(90deg, rgb(0, 146, 70) 33%, rgb(255, 255, 255) 33%, rgb(255, 255, 255) 66%, rgb(206, 43, 55) 66%)",
  FR: "linear-gradient(90deg, rgb(0, 35, 149) 33%, rgb(255, 255, 255) 33%, rgb(255, 255, 255) 66%, rgb(237, 41, 57) 66%)",
  GB: "linear-gradient(rgb(1, 33, 105) 100%, rgb(255, 255, 255) 0%)", // Simplified
};

export default function AcademyCard({ academy }: AcademyCardProps) {
  const {
    slug,
    name,
    city,
    country_name,
    country_code,
    primary_image_url,
    duration_label,
    age_min,
    age_max,
    features,
    price_from,
    price_currency,
  } = academy;

  const flagGradient = COUNTRY_FLAGS[country_code.toUpperCase()] || "linear-gradient(to bottom, #ccc, #eee)";
  
  const parsedFeatures = typeof features === "string" 
    ? (features.startsWith("[") ? JSON.parse(features) : features.split(","))
    : (Array.isArray(features) ? features : []);

  return (
    <div className="bg-acad-card-bg border border-acad-card-border rounded-xl overflow-hidden shadow-[0px_4px_15px_0px_rgba(0,0,0,0.05)] flex flex-col">
      {/* Image */}
      <div className="relative h-62.5 w-full">
        <Image 
          src={primary_image_url?.replace(/^http:\/\/localhost\//, "https://api.golafly.com/") || "/placeholder-academy.png"} 
          alt={name} 
          fill 
          className="object-cover" 
        />
        {/* Flag */}
        <div
          className="absolute bottom-4 left-5 w-7.5 h-5 rounded-[2px] border border-white/30 overflow-hidden"
          style={{ backgroundImage: flagGradient }}
          title={country_name}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-[22px] font-bold text-acad-text-heading mb-2.5">
          {name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="size-3 rounded-md border-2 border-acad-gold" />
          <span className="text-sm text-acad-text-subtle">{city}, {country_name}</span>
        </div>

        {/* Duration & Ages */}
        <div className="flex items-center justify-between mb-5">
          <span className="text-sm text-acad-text">
            <span className="text-acad-text-subtle">○ </span>
            {duration_label}
          </span>
          <span className="text-sm text-acad-text">
            Ages: <span className="font-bold">{age_min} - {age_max}</span>
          </span>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-2 mb-6">
          {parsedFeatures.slice(0, 4).map((feature: string) => (
            <span key={feature} className="text-[13px] text-acad-text-muted">
              ✓ {feature}
            </span>
          ))}
        </div>

        {/* Divider + Price + CTA */}
        <div className="border-t border-acad-divider pt-5 mt-auto flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-acad-text-subtle block">From</span>
            <span className="text-2xl font-bold text-acad-price">
              {price_currency} {Number(price_from).toLocaleString()}
            </span>
          </div>
          <Link
            href={`/academy/${academy.id}`}
            className="w-full btn-primary text-center text-xs py-3 rounded uppercase font-bold"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
