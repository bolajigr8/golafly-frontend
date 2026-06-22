"use client";

import Link from "next/link";
import { Trophy, MapPin, UserCircle, Calendar, Clock, Share2 } from "lucide-react";
import { Routes } from "@/routes";
import type { Offer } from "@/services/offers";
import { DetailRow } from "./detail-row";
import { RenderIcon } from "../render-icon";
import { useState } from "react";
import { ShareDialog } from "@/components/shared/ShareDialog";
import { stripHtmlToText } from "@/lib/content-normalizers";

export function ClubOfferCard({ offer }: { offer: Offer }) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const details = (offer.details || {}) as Record<string, any>;
  return (
    <div className="bg-lp-bg-card border border-lp-border rounded-[4px] p-[24px] lg:p-[33px] h-full flex flex-col justify-between">
      {/* Header */}
      <div className="border-b border-lp-border pb-[20px] lg:pb-[21px] mb-[24px] lg:mb-[32px]">
        <div className="flex items-center gap-[16px] lg:gap-[20px]">
          <div className="bg-lp-bg-alt border border-brand-gold-main/30 rounded-full size-[56px] lg:size-[64px] flex items-center justify-center flex-shrink-0 overflow-hidden">
            <RenderIcon value={details.icon || offer.icon_image} fallback="🏟️" />
          </div>
          <h3 className="text-lp-text-heading text-[18px] lg:text-[20px] font-bold uppercase leading-[1.3] flex-1">
            {offer.title}
          </h3>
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
          label="Club"
          value={details.club || "N/A"}
        />
        <DetailRow
          icon={<MapPin className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Location"
          value={details.location || "N/A"}
        />
        <DetailRow
          icon={<UserCircle className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Type"
          value={details.type || "N/A"}
        />
        <DetailRow
          icon={<Calendar className="size-[14px] lg:size-[15px] text-lp-text-subtle" />}
          label="Duration"
          value={details.duration || "N/A"}
        />
        <DetailRow
          icon={<Clock className="size-[14px] lg:size-[15px] text-brand-gold-main" />}
          label="Deadline"
          value={offer.deadline || "Open"}
          highlight
        />
      </div>

      <Link
        href={Routes.applyNowWithProgram("player-management")}
        className="btn-primary w-full text-center block"
      >
        APPLY NOW
      </Link>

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
