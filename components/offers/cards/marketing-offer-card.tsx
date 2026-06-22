"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Trophy, Armchair, Clock, MapPin, UserCircle, Calendar, ChevronDown, ChevronUp, Share2 } from "lucide-react";
import { Routes } from "@/routes";
import type { Offer } from "@/services/offers";
import { RenderIcon } from "../render-icon";
import { stripHtmlToText } from "@/lib/content-normalizers";
import { ShareDialog } from "@/components/shared/ShareDialog";

export function SportsMarketingOfferCard({ offer }: { offer: Offer }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const details = (offer.details || {}) as Record<string, any>;
  const badges = Array.isArray(offer.badges) ? offer.badges : (Array.isArray(details.badges) ? details.badges : []);
  const addOns = Array.isArray(details.addOns) ? details.addOns : [];
  const includedInPackage = Array.isArray(details.includedInPackage) ? details.includedInPackage : [];
  
  return (
    <div className="bg-brand-green-main text-white border border-brand-gold-main/30 rounded-lg shadow-sm p-5 lg:p-6 h-full flex flex-col">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-4">
        {/* Flag + Country Code */}
        <div className="flex items-center gap-2">
          <div className="size-7 rounded-full bg-lp-bg-alt border border-brand-gold-main/20 flex items-center justify-center overflow-hidden">
             <RenderIcon value={details.flag || offer.icon_image} fallback="🇪🇸" className="size-5 object-contain" />
          </div>
          <span className="text-lp-text-heading text-[13px] font-semibold tracking-wide">
            {offer.country_code || details.countryCode || "EU"}
          </span>
        </div>
        {/* Share Button */}
        <button 
          onClick={() => setIsShareOpen(true)}
          className="size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-brand-gold-main hover:border-brand-gold-main/30 transition-all ml-auto"
          title="Share Offer"
        >
          <Share2 className="size-4" />
        </button>
        {/* Badges */}
        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          {badges.map((badge: string, i: number) => (
            <span
              key={i}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.3px] ${
                i === 0 && badges.length > 1
                  ? "bg-brand-gold-main/15 text-brand-gold-main border border-brand-gold-main/30"
                  : "bg-[rgba(255,255,255,0.04)] text-lp-text-muted border border-[rgba(255,255,255,0.15)]"
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lp-text-heading text-[16px] lg:text-[18px] font-bold leading-[1.25] mb-2">
        {offer.title}
      </h3>

      {/* Description */}
      <div className="mb-5">
        <p className={`text-lp-text-subtle text-[12px] lg:text-[13px] leading-[1.5] ${isExpanded ? "whitespace-pre-wrap" : "line-clamp-3"}`}>
          {(() => {
            const raw = stripHtmlToText(offer.description);
            if (raw) return raw;
            const fallback = details.description;
            if (typeof fallback === "string") return stripHtmlToText(fallback);
            return "Inquire for details";
          })()}
        </p>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-brand-gold-main text-[11px] font-semibold flex items-center gap-1 mt-1 hover:underline transition-all"
        >
          {isExpanded ? (
            <>Read less <ChevronUp className="size-3" /></>
          ) : (
            <>Read more <ChevronDown className="size-3" /></>
          )}
        </button>
      </div>

      {/* Details Grid - 3 cols */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 mb-5">
        {/* League */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <Trophy className="size-3 text-brand-gold-main" />
            <span className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3px]">
              League
            </span>
          </div>
          <p className="text-lp-text-heading text-[12px] lg:text-[13px] font-medium leading-tight">
            {details.league?.value || "N/A"}{" "}
            <span className="text-lp-text-subtle text-[11px] font-normal">
              {details.league?.extra || ""}
            </span>
          </p>
        </div>

        {/* Placement */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <Armchair className="size-3 text-brand-gold-main" />
            <span className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3px]">
              Placement
            </span>
          </div>
          <p className="text-lp-text-heading text-[12px] lg:text-[13px] font-medium leading-tight">
            {details.placement || "N/A"}
          </p>
        </div>

        {/* Exposure */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <Clock className="size-3 text-brand-gold-main" />
            <span className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3px]">
              Exposure
            </span>
          </div>
          <p className="text-lp-text-heading text-[12px] lg:text-[13px] font-medium leading-tight">
            {details.exposure || "N/A"}
          </p>
        </div>

        {/* Market */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <MapPin className="size-3 text-brand-gold-main" />
            <span className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3px]">
              Market
            </span>
          </div>
          <p className="text-lp-text-heading text-[12px] lg:text-[13px] font-medium leading-tight">
            {details.market || "N/A"}
          </p>
        </div>

        {/* Audience Reach */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <UserCircle className="size-3 text-brand-gold-main" />
            <span className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3px]">
              Audience Reach
            </span>
          </div>
          <p className="text-lp-text-heading text-[12px] lg:text-[13px] font-medium leading-tight">
            {details.audienceReach?.value || "N/A"}{" "}
            <span className="text-lp-text-subtle text-[11px] font-normal">
              {details.audienceReach?.extra || ""}
            </span>
          </p>
          <p className="text-lp-text-subtle text-[11px] font-normal leading-tight">
            {details.audienceReach?.extra2 || ""}
          </p>
        </div>

        {/* Content Rights */}
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <Calendar className="size-3 text-brand-gold-main" />
            <span className="text-brand-gold-main text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3px]">
              Content Rights
            </span>
          </div>
          <p className="text-lp-text-heading text-[12px] lg:text-[13px] font-medium leading-tight">
            {details.contentRights || "N/A"}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-lp-border mb-5" />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-auto">
        {/* Left Column */}
        <div className="flex flex-col gap-4">
          {/* Price & CTA */}
          <div>
            <p className="text-brand-gold-main text-[16px] lg:text-[18px] font-bold uppercase mb-3">
              From {offer.price_from || details.price || "Contact"}
            </p>
            <Link
              href={Routes.applyNowWithProgram("sports-marketing")}
              className="btn-primary !text-[12px] !px-6 !py-2 !min-h-[38px] !min-w-[120px]"
            >
              GET IN TOUCH
            </Link>
          </div>

          {/* Optional Add-ons */}
          <div>
            <h4 className="text-brand-gold-main text-[12px] lg:text-[13px] font-semibold italic mb-2.5">
              Optional Add-ons:
            </h4>
            <ul className="space-y-1.5">
              {addOns.map((addOn: string, i: number) => (
                <li key={i} className="flex items-center gap-2">
                  <svg
                    className="size-[9px] text-brand-gold-main shrink-0"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <path
                      d="M1 5.5L3.5 8L9 2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-lp-text-muted text-[12px] lg:text-[13px]">
                    {addOn}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-3">
          {/* Preview Image */}
          {(offer.hero_image || details.image) && (
            <div className="relative w-full h-[110px] lg:h-[130px] rounded-md overflow-hidden border border-lp-border">
              <Image
                src={offer.hero_image || details.image || ""}
                alt={offer.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2 left-3">
                <span className="text-lp-text-heading text-[12px] lg:text-[13px] font-bold tracking-wide">
                  GOLAFLY
                </span>
              </div>
            </div>
          )}

          {/* Included in Package */}
          <div>
            <h4 className="text-brand-gold-main text-[12px] lg:text-[13px] font-semibold italic mb-2">
              Included in Package
            </h4>
            <ul className="space-y-1.5">
              {includedInPackage.map((item: string, i: number) => (
                <li key={i} className="flex items-center gap-2">
                  <svg
                    className="size-[9px] text-brand-gold-main shrink-0"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <path
                      d="M1 5.5L3.5 8L9 2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-lp-text-muted text-[12px] lg:text-[13px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ShareDialog
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        url={`${typeof window !== "undefined" ? window.location.origin : ""}${Routes.offers}?offer=${offer.id}`}
        title={offer.title}
        description={stripHtmlToText(offer.description)}
      />
    </div>
  );
}
