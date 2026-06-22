"use client";

import { useMemo } from "react";
import Image from "next/image";
import { type Academy } from "@/services/academy";
import Hero from "@/components/package-detail/hero";
import AcademyCheckoutCard from "@/components/academy/academy-checkout-card";
import type { TourismPackage } from "@/lib/tourism-packages-data";
import {
  getHtmlContent,
  isHtmlLike,
  stripHtmlToText,
} from "@/lib/content-normalizers";

interface AcademyDetailClientProps {
  academy: Academy;
}

function parseFeatures(features: Academy["features"]): string[] {
  if (typeof features === "string") {
    try {
      const parsed = JSON.parse(features);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return features.split(",").map((f) => f.trim()).filter(Boolean);
    }
  }
  return Array.isArray(features) ? features : [];
}

function adaptAcademyToPackage(academy: Academy): TourismPackage {
  const galleryImages = (academy.images || [])
    .map((img) => img.url || "")
    .filter(Boolean);

  const heroImage =
    academy.header_image_url ||
    academy.primary_image_url ||
    galleryImages[0] ||
    "";

  const features = parseFeatures(academy.features);
  const descRaw = academy.description;
  const overview =
    typeof descRaw === "string" ? descRaw : descRaw?.html ?? "";

  return {
    slug: academy.slug,
    category: "trial",
    image: heroImage,
    name: academy.name,
    location: `${academy.city}, ${academy.country_name}`,
    cities: academy.city,
    features,
    cost: `${academy.price_currency} ${academy.price_from}`,
    costNumeric: academy.price_from ? parseFloat(String(academy.price_from)) : 0,
    currency: academy.price_currency,
    tourDates: academy.duration_label,
    overview,
    inclusions: features,
    itinerary: [],
    galleryImages,
    facilityImages: [],
    terms: academy.terms_and_conditions ? [academy.terms_and_conditions] : [],
    brochureUrl: undefined,
  };
}

export default function AcademyDetailClient({ academy }: AcademyDetailClientProps) {
  const tourPackage = useMemo(() => adaptAcademyToPackage(academy), [academy]);
  const galleryImages = tourPackage.galleryImages;

  const overviewHtml = getHtmlContent(tourPackage.overview)?.replace(/&nbsp;/g, " ");
  const overviewText = stripHtmlToText(tourPackage.overview)?.replace(/&nbsp;/g, " ");

  return (
    <div>
      <Hero tourPackage={tourPackage} />

      <div className="min-h-screen bg-white dark:bg-[#050505] transition-colors duration-300 overflow-hidden">
        <section className="relative max-w-[1450px] mx-auto px-6 lg:px-12 py-12 lg:py-20">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#a3ff00]/10 dark:bg-[#a3ff00]/5 blur-[150px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_450px] gap-16 items-start">
            {/* Main Content */}
            <div className="relative z-10">
              <p className="text-[#a3ff00] text-[10px] font-black uppercase tracking-[0.4em] mb-6">
                About The Academy
              </p>

              <h1 className="text-4xl lg:text-7xl font-black leading-[0.9] tracking-tighter text-zinc-900 dark:text-white uppercase mb-10">
                {academy.name}
              </h1>

              <div className="prose prose-zinc dark:prose-invert max-w-none">
                {overviewHtml && isHtmlLike(tourPackage.overview) ? (
                  <div
                    className="text-zinc-600 dark:text-zinc-400 text-base lg:text-lg leading-relaxed mb-12 space-y-6"
                    dangerouslySetInnerHTML={{ __html: overviewHtml }}
                  />
                ) : (
                  <p className="text-zinc-600 dark:text-zinc-400 text-base lg:text-lg leading-relaxed mb-12">
                    {overviewText || "Program details will be updated soon."}
                  </p>
                )}
              </div>

              {/* Gallery */}
              {galleryImages.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {galleryImages.map((src, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-[32px] bg-zinc-100 dark:bg-zinc-900"
                    >
                      <Image
                        width={1000}
                        height={1000}
                        quality={100}
                        loading="lazy"
                        alt={`${academy.name} gallery`}
                        src={src}
                        className="h-[360px] w-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Checkout Card */}
            <div className="lg:sticky lg:top-12">
              <AcademyCheckoutCard academy={academy} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
