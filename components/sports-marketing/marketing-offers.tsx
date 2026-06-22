"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Routes } from "@/routes";
import CardCarousel from "@/components/shared/CardCarousel";
import {
  Trophy,
  LayoutGrid,
  Signal,
  MapPin,
  Users,
  FileText,
  Loader2,
} from "lucide-react";
import { useGetLandingOffers } from "@/hooks/use-offers";
import type { Offer } from "@/services/offers";

interface SportsMarketingOffer {
  id: number;
  countryCode: string;
  flag: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  featured: boolean;
  window: string;
  league: string;
  leagueNote: string;
  placement: string;
  exposure: string;
  exposureNote: string;
  market: string;
  audienceReach: string;
  audienceReachNote: string;
  audienceReachNote2: string;
  contentRights: string;
  price: string;
  addOns: string[];
  included: string[];
  image: string;
  imageLabel: string;
  buttonText: string;
  buttonHref: string;
}



// ─── Sports Marketing Card (Desktop) ──────────────────────────
function OfferCard({ offer }: { offer: SportsMarketingOffer }) {
  const details: {
    icon: React.ReactNode;
    label: string;
    value: string;
    note?: string;
    note2?: string;
  }[] = [
    {
      icon: <Trophy className="size-4 text-[#cfa336]" />,
      label: "LEAGUE",
      value: offer.league,
      note: offer.leagueNote,
    },
    {
      icon: <LayoutGrid className="size-4 text-[#cfa336]" />,
      label: "PLACEMENT",
      value: offer.placement,
    },
    {
      icon: <Signal className="size-4 text-[#cfa336]" />,
      label: "EXPOSURE",
      value: offer.exposure,
    },
    {
      icon: <MapPin className="size-4 text-[#cfa336]" />,
      label: "MARKET",
      value: offer.market,
    },
    {
      icon: <Users className="size-4 text-[#cfa336]" />,
      label: "AUDIENCE REACH",
      value: offer.audienceReach,
      note: offer.audienceReachNote,
      note2: offer.audienceReachNote2,
    },
    {
      icon: <FileText className="size-4 text-[#cfa336]" />,
      label: "CONTENT RIGHTS",
      value: offer.contentRights,
    },
  ];

  return (
    <div className="bg-[rgba(0,0,0,0.55)] backdrop-blur-sm border border-[rgba(255,255,255,0.08)] rounded-xl p-6 lg:p-10 h-full">
    <div className="flex flex-col h-full gap-5">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-6 rounded-[2px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.5)]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(170, 21, 27) 25%, rgb(241, 191, 0) 25%, rgb(241, 191, 0) 75%, rgb(170, 21, 27) 75%)",
            }}
          />
          <span className="text-white text-lg font-bold">
            {offer.countryCode}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {offer.featured && (
            <div className="bg-[#1a3b25] px-4 py-2 rounded-full shadow-[0px_0px_10px_0px_rgba(26,59,37,0.5)]">
              <span className="text-[#a7f3d0] text-xs font-bold uppercase tracking-[0.5px]">
                {offer.category}
              </span>
            </div>
          )}
          <div className="bg-white/8 border border-white/10 px-4 py-2 rounded-full">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-[0.5px]">
              {offer.window}
            </span>
          </div>
        </div>
      </div>

      {/* Title */}
      <Link href={offer.buttonHref} className="block mb-4">
        <h3 className="text-white text-[28px] lg:text-[32px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>

      {/* Description */}
      <p className="text-gray-400 text-[15px] lg:text-base leading-[25.6px] max-w-[650px]">
        {offer.description}
      </p>

      {/* Details Grid */}
      <div className="grid grid-cols-3 gap-x-8 gap-y-6 py-5 border-b border-white/10">
        {details.map((detail, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {detail.icon}
              <span className="text-brand-gold-main text-xs font-semibold uppercase tracking-[0.5px]">
                {detail.label}
              </span>
            </div>
            <div>
              <span className="text-white text-[15px] font-medium">
                {detail.value}
              </span>
              {detail.note && (
                <span className="text-gray-400 text-[13px] ml-1">
                  {detail.note}
                </span>
              )}
              {detail.note2 && (
                <p className="text-gray-400 text-[13px]">
                  {detail.note2}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-3 gap-x-8 items-start mt-auto">
        {/* Price & CTA */}
        <div className="flex flex-col gap-4">
          <span className="text-brand-gold-main text-xl font-semibold uppercase">
            {offer.price}
          </span>
          <Link
            href={offer.buttonHref}
            className="inline-flex items-center justify-center px-6 py-4 rounded text-black text-base font-bold uppercase shadow-[0px_4px_12px_0px_rgba(238,182,35,0.3)] hover:brightness-110 transition-all"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgb(238, 182, 35) 0%, rgb(196, 146, 22) 100%)",
            }}
          >
            {offer.buttonText}
          </Link>
        </div>

        {/* Add-ons */}
        <div className="flex flex-col gap-4">
          <span className="text-brand-gold-main text-sm font-medium">
            Optional Add-ons:
          </span>
          <div className="flex flex-col gap-2.5">
            {offer.addOns.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-brand-gold-main text-xs mt-0.5">✓</span>
                <span className="text-gray-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image & Included */}
        <div className="flex flex-col gap-5">
          {offer.image && (
            <div className="relative w-full aspect-video border border-white/10 rounded overflow-hidden">
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="text-white text-lg font-bold tracking-[1px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                  {offer.imageLabel}
                </span>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-4 pt-2">
            <span className="text-brand-gold-main text-sm font-medium">
              Included in Package
            </span>
            <div className="flex flex-col gap-2.5">
              {offer.included.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="text-brand-gold-main text-xs mt-0.5">✓</span>
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

// ─── Sports Marketing Card (Mobile) ──────────────────────────
function OfferCardMobile({ offer }: { offer: SportsMarketingOffer }) {
  return (
    <div className="bg-[rgba(0,0,0,0.55)] backdrop-blur-sm border border-[rgba(255,255,255,0.08)] rounded-xl p-4">
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-[18px] rounded-[2px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.5)]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(170, 21, 27) 25%, rgb(241, 191, 0) 25%, rgb(241, 191, 0) 75%, rgb(170, 21, 27) 75%)",
            }}
          />
          <span className="text-white text-sm font-bold">
            {offer.countryCode}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {offer.featured && (
            <div className="bg-[#1a3b25] px-2.5 py-1 rounded-full">
              <span className="text-[#a7f3d0] text-[9px] font-bold uppercase">
                {offer.category}
              </span>
            </div>
          )}
          <div className="bg-white/8 border border-white/10 px-2.5 py-1 rounded-full">
            <span className="text-gray-300 text-[9px] font-bold uppercase">
              {offer.window}
            </span>
          </div>
        </div>
      </div>

      {/* Title */}
      <Link href={offer.buttonHref} className="block">
        <h3 className="text-white text-[18px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>

      {/* Description */}
      <p className="text-gray-400 text-[12px] leading-[19px]">
        {offer.description}
      </p>

      {/* Details Grid - 2 cols on mobile */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-3 border-t border-b border-white/10">
        {[
          {
            icon: <Trophy className="size-3.5 text-brand-gold-main" />,
            label: "LEAGUE",
            value: offer.league,
          },
          {
            icon: <LayoutGrid className="size-3.5 text-brand-gold-main" />,
            label: "PLACEMENT",
            value: offer.placement,
          },
          {
            icon: <Signal className="size-3.5 text-brand-gold-main" />,
            label: "EXPOSURE",
            value: offer.exposure,
          },
          {
            icon: <MapPin className="size-3.5 text-brand-gold-main" />,
            label: "MARKET",
            value: offer.market,
          },
          {
            icon: <Users className="size-3.5 text-brand-gold-main" />,
            label: "REACH",
            value: `${offer.audienceReach} ${offer.audienceReachNote}`,
          },
          {
            icon: <FileText className="size-3.5 text-brand-gold-main" />,
            label: "CONTENT",
            value: offer.contentRights,
          },
        ].map((detail, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              {detail.icon}
              <span className="text-brand-gold-main text-[9px] font-semibold uppercase tracking-[0.5px]">
                {detail.label}
              </span>
            </div>
            <span className="text-white text-[11px] font-medium">
              {detail.value}
            </span>
          </div>
        ))}
      </div>

      {/* Image */}
      {offer.image && (
        <div className="relative w-full aspect-video border border-white/10 rounded overflow-hidden">
          <Image
            src={offer.image}
            alt={offer.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] via-transparent to-transparent" />
          <div className="absolute bottom-2 left-2">
            <span className="text-white text-sm font-bold tracking-[1px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              {offer.imageLabel}
            </span>
          </div>
        </div>
      )}

      {/* Add-ons */}
      <div className="flex flex-col gap-2">
        <span className="text-brand-gold-main text-[11px] font-medium">
          Optional Add-ons:
        </span>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {offer.addOns.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="text-brand-gold-main text-[10px]">✓</span>
              <span className="text-gray-300 text-[11px]">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Included */}
      <div className="flex flex-col gap-2">
        <span className="text-brand-gold-main text-[11px] font-medium">
          Included in Package:
        </span>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {offer.included.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="text-brand-gold-main text-[10px]">✓</span>
              <span className="text-gray-300 text-[11px]">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price & CTA */}
      <div className="flex items-center justify-between">
        <span className="text-brand-gold-main text-lg font-semibold uppercase">
          {offer.price}
        </span>
      </div>
      <Link
        href={offer.buttonHref}
        className="w-full inline-flex items-center justify-center px-6 py-3 rounded text-black text-sm font-bold uppercase hover:brightness-110 transition-all"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgb(238, 182, 35) 0%, rgb(196, 146, 22) 100%)",
        }}
      >
        {offer.buttonText}
      </Link>
    </div>
    </div>
  );
}

export default function MarketingOffers() {
  const { data: offersResponse, isLoading } = useGetLandingOffers("sports_marketing_offers");
  const rawOffers = offersResponse || [];

  const offersData: SportsMarketingOffer[] = React.useMemo(() => {
    return rawOffers.map((o: Offer) => {
      const details = (o.details as Record<string, unknown>) || {};
      return {
        id: o.id,
        countryCode: o.country_code || (details.countryCode as string) || "EU",
        flag: (details.flag as string) || "🇪🇸",
        title: o.title,
        description: (() => {
          const desc = o.description || details.description;
          if (!desc) return "Inquire for details";
          if (typeof desc === "string") return desc;
          if (typeof desc === "object" && "html" in desc)
            return (desc as { html?: string }).html || "Inquire for details";
          return "Inquire for details";
        })(),
        category: (details.category as string) || "Featured",
        categoryColor: (details.categoryColor as string) || "text-[#a7f3d0]",
        featured: !!details.featured,
        window: o.season_label || (details.window as string) || "Current Season",
        league: (details.league as any)?.value || (details.league as string) || "N/A",
        leagueNote: (details.league as any)?.extra || (details.leagueNote as string) || "",
        placement: (details.placement as string) || "N/A",
        exposure: (details.exposure as string) || "N/A",
        exposureNote: (details.exposureNote as string) || "",
        market: (details.market as string) || "N/A",
        audienceReach: (details.audienceReach as any)?.value || (details.audienceReach as string) || "N/A",
        audienceReachNote: (details.audienceReach as any)?.extra || (details.audienceReachNote as string) || "",
        audienceReachNote2: (details.audienceReach as any)?.extra2 || (details.audienceReachNote2 as string) || "",
        contentRights: (details.contentRights as string) || "N/A",
        price: o.price_from || (details.price as string) || "Contact Us",
        addOns: Array.isArray(details.addOns) ? details.addOns : [],
        included: Array.isArray(details.includedInPackage) ? details.includedInPackage : (Array.isArray(details.included) ? details.included : []),
        image: o.hero_image || (details.image as string) || "",
        imageLabel: (details.imageLabel as string) || "MARKETING",
        buttonText: (details.buttonText as string) || "GET IN TOUCH",
        buttonHref: (details.buttonHref as string) || Routes.applyNow,
      };
    });
  }, [rawOffers]);

  if (isLoading) {
    return (
      <section className="dark-section relative w-full overflow-hidden min-h-[400px] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-brand-gold-main animate-spin" />
      </section>
    );
  }

  if (offersData.length === 0) return null;

  return (
    <section className="dark-section relative w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/23160221c4fd1e9e6958ebf795a78f3e1f44cf97.png"
          alt="Stadium Background"
          fill
          className="object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.6)] to-[rgba(0,0,0,0.8)]" />

      {/* Content */}
      <div className="relative container-custom px-custom py-10 lg:py-16 flex flex-col items-center">
        {/* Icon */}
        <div className="w-[80px] lg:w-[120px] h-[80px] lg:h-[120px] mb-6 flex items-center justify-center">
          <Image
            src="/514f48b9228f5a53f09791a1ef8c04ac35cb24e1.png"
            alt="Sports Marketing"
            width={120}
            height={120}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Heading */}
        <h2 className="text-brand-gold-main text-[28px] lg:text-[36px] font-bold tracking-[1px] uppercase text-center mb-10 lg:mb-12 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Sports Marketing Offers
        </h2>

        {/* Desktop: Single card per slide */}
        <div className="hidden lg:block w-full max-w-[1160px] mb-16">
          <CardCarousel>
            {offersData.map((offer) => (
              <div key={offer.id} className="px-2">
                <OfferCard offer={offer} />
              </div>
            ))}
          </CardCarousel>
        </div>

        {/* Mobile: CardCarousel */}
        <div className="lg:hidden w-full mb-12">
          <CardCarousel>
            {offersData.map((offer) => (
              <div key={offer.id} className="px-2">
                <OfferCardMobile offer={offer} />
              </div>
            ))}
          </CardCarousel>
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col items-center gap-3 max-w-[600px] text-center">
          <h3 className="text-brand-gold-main text-[18px] lg:text-[22px] font-semibold uppercase leading-normal">
            Reach Millions of Football Fans in Spain and Beyond
          </h3>
          <p className="text-lp-text-heading text-[14px] lg:text-[16px] leading-[24px] mb-2">
            Boost your brand&apos;s visibility with strategic sports marketing
            opportunities in top leagues.
          </p>
          <Link href={Routes.offers} className="btn-primary">
            VIEW ALL OFFERS
          </Link>
        </div>
      </div>
    </section>
  );
}
