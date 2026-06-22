"use client";

import Link from "next/link";
import { Trophy, MapPin, Armchair, Wine, Share2 } from "lucide-react";
import { Routes } from "@/routes";
import type { Offer } from "@/services/offers";
import { DetailRow } from "./detail-row";
import { RenderIcon } from "../render-icon";
import { ShareDialog } from "@/components/shared/ShareDialog";
import { stripHtmlToText } from "@/lib/content-normalizers";
import { useState } from "react";

export function MatchdayCard({ offer }: { offer: Offer }) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const details = (offer.details || {}) as Record<string, any>;
  return (
    <div className="bg-lp-bg-card border border-lp-border rounded-[4px] p-[24px] lg:p-[33px] h-full flex flex-col justify-between">
      {/* Header */}
      <div className="border-b border-lp-border pb-[20px] lg:pb-[21px] mb-[24px] lg:mb-[32px]">
        <div className="flex items-center gap-[16px] lg:gap-[20px]">
          <div className="bg-lp-bg-alt border border-brand-gold-main/30 rounded-full size-[56px] lg:size-[64px] flex items-center justify-center flex-shrink-0 overflow-hidden">
            <RenderIcon value={details.flag || offer.icon_image} fallback="🏟️" />
          </div>
          <div className="flex-1">
            <h3 className="text-lp-text-heading text-[18px] lg:text-[20px] font-bold uppercase leading-[1.3]">
              {offer.title}
            </h3>
            <span className="text-lp-text-subtle text-[12px] lg:text-[13px] uppercase tracking-[0.5px]">
              {details.date || offer.season_label || "TBA"}
            </span>
          </div>
          <button 
            onClick={() => setIsShareOpen(true)}
            className="size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-brand-gold-main hover:border-brand-gold-main/30 transition-all ml-auto"
            title="Share Offer"
          >
            <Share2 className="size-4" />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-[14px] lg:space-y-[16px] mb-[24px] lg:mb-[32px] flex-grow">
        <DetailRow
          icon={<Trophy className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Competition"
          value={details.competition || "N/A"}
        />
        <DetailRow
          icon={<MapPin className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Venue"
          value={details.venue && details.venueLocation ? `${details.venue}, ${details.venueLocation}` : (details.venue || "N/A")}
        />
        <DetailRow
          icon={<Armchair className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Seating"
          value={details.seating || "N/A"}
        />
        <DetailRow
          icon={<Wine className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Hospitality"
          value={details.hospitality || "N/A"}
        />
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-lp-border pt-[16px] lg:pt-[20px]">
        <div className="flex items-baseline gap-1">
          <span className="text-brand-gold-main text-[11px] uppercase tracking-[0.3px]">From</span>
          <span className="text-lp-text-heading text-[22px] lg:text-[24px] font-bold">
            {offer.price_from || details.price || "Contact Us"}
          </span>
          <span className="text-lp-text-subtle text-[13px]">{details.priceUnit || ""}</span>
        </div>
        <Link
          href={Routes.matchdayExperiences}
          className="btn-primary !text-[13px]"
        >
          RESERVE NOW
        </Link>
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
