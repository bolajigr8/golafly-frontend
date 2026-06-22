"use client";

import Link from "next/link";
import Image from "next/image";
import { Routes } from "@/routes";
import type { Offer } from "@/services/offers";
import { RenderIcon } from "../render-icon";
import { Share2 } from "lucide-react";
import { useState } from "react";
import { ShareDialog } from "@/components/shared/ShareDialog";
import { stripHtmlToText } from "@/lib/content-normalizers";

export function VenueCard({ offer }: { offer: Offer }) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const details = (offer.details || {}) as Record<string, any>;
  const features = Array.isArray(details.features) ? details.features : [];

  return (
    <div className="bg-lp-bg-card border border-lp-border rounded-[4px] overflow-hidden h-full flex flex-col">
      {/* Image */}
      {(offer.hero_image || details.image) && (
        <div className="relative w-full h-[180px] lg:h-[200px]">
          <Image
            src={offer.hero_image || details.image || ""}
            alt={offer.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <div className="size-6 overflow-hidden rounded-full flex items-center justify-center bg-lp-bg-alt/80 border border-brand-gold-main/20">
              <RenderIcon
                value={details.flag}
                fallback="🏟️"
                className="size-4 object-contain"
              />
            </div>
            <span className="text-lp-text-heading text-[14px] font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              {details.location || "N/A"}
            </span>
          </div>
          {/* Share Button */}
          <button 
            onClick={() => setIsShareOpen(true)}
            className="absolute top-3 right-4 size-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/80 hover:text-brand-gold-main hover:border-brand-gold-main/30 transition-all z-10"
            title="Share Offer"
          >
            <Share2 className="size-4" />
          </button>
        </div>
      )}

      <div className="p-[24px] lg:p-[33px] flex flex-col flex-grow justify-between">
        {/* Title */}
        <div className="mb-[20px] lg:mb-[24px]">
          <h3 className="text-lp-text-heading text-[18px] lg:text-[20px] font-bold uppercase leading-[1.3]">
            {offer.title}
          </h3>
        </div>

        {/* Features */}
        <div className="space-y-[10px] lg:space-y-[12px] mb-[24px] lg:mb-[32px] flex-grow">
          {features.map((feature: string, idx: number) => (
            <div key={idx} className="flex items-center gap-[10px]">
              <span className="text-brand-gold-main text-[11px]">●</span>
              <span className="text-lp-text-muted text-[14px] lg:text-[15px]">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-lp-border pt-[16px] lg:pt-[20px]">
          <span className="text-lp-text-heading text-[14px] lg:text-[15px] font-semibold">
            COST: {offer.price_from || details.cost || "Contact Us"}
          </span>
          <Link
            href={Routes.packageDetail(String(offer.id))}
            className="btn-primary !text-[13px]"
          >
            VIEW DETAILS
          </Link>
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
