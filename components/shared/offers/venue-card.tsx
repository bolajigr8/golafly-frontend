import Link from "next/link";
import Image from "next/image";
import { Routes } from "@/routes";

export interface VenueOffer {
  id: number;
  offerType: "venues";
  countryCode: string;
  flag: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  featured: boolean;
  window: string;
  image: string;
  location: string;
  features: string[];
  cost: string;
  slug: string;
}

export function VenueCard({ offer }: { offer: VenueOffer }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-base">{offer.flag}</span>
            <div className="bg-lp-bg-card-alt px-2 py-0.5 rounded-full">
              <span className="text-lp-text text-[11px] font-semibold uppercase tracking-[0.8px]">
                {offer.countryCode}
              </span>
            </div>
          </div>
          <Link href={Routes.venueDetail(offer.slug)} className="block">
            <h3 className="text-lp-text-heading text-[17px] font-bold leading-tight truncate hover:text-brand-gold-main transition-colors cursor-pointer">
              {offer.title}
            </h3>
          </Link>
        </div>
        <div className="bg-lp-bg-card-alt px-2.5 py-1 rounded-full shrink-0 ml-3">
          <span className="text-lp-text text-[10px] font-medium uppercase tracking-[0.6px]">
            {offer.window}
          </span>
        </div>
      </div>

      {offer.image && (
        <div className="relative w-full h-[140px] rounded-lg overflow-hidden mb-3 border-b-2 border-brand-gold-main">
          <Image
            src={offer.image}
            alt={offer.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-2 left-3">
            <span className="text-lp-text-heading text-[13px] font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              {offer.location}
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-x-5 gap-y-2 py-3 border-t border-b border-lp-border mb-3">
        {offer.features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span className="text-brand-gold-main text-[11px]">●</span>
            <span className="text-lp-text-muted text-[13px]">{feature}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <Link
          href={Routes.venueDetail(offer.slug)}
          className="btn-primary !py-2 !px-5 !text-[13px]"
        >
          VIEW DETAILS
        </Link>
        <span className="text-lp-text-heading text-[14px] font-semibold">
          COST: {offer.cost}
        </span>
      </div>
    </div>
  );
}

export function VenueCardMobile({ offer }: { offer: VenueOffer }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <span>{offer.flag}</span>
        <span className="text-lp-text-heading text-[11px] font-bold">
          {offer.countryCode}
        </span>
        <div className="bg-lp-bg-card-alt px-2 py-0.5 rounded-full ml-auto">
          <span className="text-lp-text text-[9px] font-medium uppercase tracking-[0.5px]">
            {offer.window}
          </span>
        </div>
      </div>
      <Link href={Routes.venueDetail(offer.slug)} className="block mb-1">
        <h3 className="text-lp-text-heading text-[15px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>

      {offer.image && (
        <div className="relative w-full h-[120px] rounded overflow-hidden mb-2.5 border-b-2 border-brand-gold-main">
          <Image
            src={offer.image}
            alt={offer.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-1.5 left-2.5">
            <span className="text-lp-text-heading text-[11px] font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              {offer.location}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-1.5 py-2.5 border-t border-b border-lp-border mb-3">
        {offer.features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span className="text-brand-gold-main text-[10px]">●</span>
            <span className="text-lp-text-muted text-[11px]">{feature}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-lp-text-heading text-[12px] font-semibold">
          COST: {offer.cost}
        </span>
      </div>
      <Link
        href={Routes.venueDetail(offer.slug)}
        className="btn-primary w-full !py-2 !text-[12px]"
      >
        VIEW DETAILS
      </Link>
    </div>
  );
}