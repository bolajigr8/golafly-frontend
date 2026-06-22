import Link from "next/link";
import Image from "next/image";
import {
  Trophy,
  LayoutGrid,
  Signal,
  MapPin,
  Users,
  FileText,
} from "lucide-react";

export interface SportsMarketingOffer {
  id: number;
  offerType: "sports-marketing";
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

export function SportsMarketingCard({
  offer,
}: {
  offer: SportsMarketingOffer;
}) {
  const details: {
    icon: React.ReactNode;
    label: string;
    value: string;
    note?: string;
    note2?: string;
  }[] = [
    {
      icon: <Trophy className="size-4 text-brand-gold-main" />,
      label: "LEAGUE",
      value: offer.league,
      note: offer.leagueNote,
    },
    {
      icon: <LayoutGrid className="size-4 text-brand-gold-main" />,
      label: "PLACEMENT",
      value: offer.placement,
    },
    {
      icon: <Signal className="size-4 text-brand-gold-main" />,
      label: "EXPOSURE",
      value: offer.exposure,
    },
    {
      icon: <MapPin className="size-4 text-brand-gold-main" />,
      label: "MARKET",
      value: offer.market,
    },
    {
      icon: <Users className="size-4 text-brand-gold-main" />,
      label: "AUDIENCE REACH",
      value: offer.audienceReach,
      note: offer.audienceReachNote,
      note2: offer.audienceReachNote2,
    },
    {
      icon: <FileText className="size-4 text-brand-gold-main" />,
      label: "CONTENT RIGHTS",
      value: offer.contentRights,
    },
  ];

  return (
    <div className="flex flex-col h-full gap-5">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-6 rounded-[2px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.5)]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(170, 21, 27) 25%, rgb(241, 191, 0) 25%, rgb(241, 191, 0) 75%, rgb(170, 21, 27) 75%)",
            }}
          />
          <span className="text-lp-text-heading text-lg font-bold">
            {offer.countryCode}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {offer.featured && (
            <div className="bg-[#dcfce7] dark:bg-[#1a3b25] px-4 py-2 rounded-full dark:shadow-[0px_0px_10px_0px_rgba(26,59,37,0.5)]">
              <span className="text-[#16a34a] dark:text-[#a7f3d0] text-xs font-bold uppercase tracking-[0.5px]">
                {offer.category}
              </span>
            </div>
          )}
          <div className="bg-lp-bg-card-alt border border-lp-border px-4 py-2 rounded-full">
            <span className="text-lp-text-muted text-xs font-bold uppercase tracking-[0.5px]">
              {offer.window}
            </span>
          </div>
        </div>
      </div>

      <Link href={offer.buttonHref} className="block mb-4">
        <h3 className="text-lp-text-heading text-[28px] lg:text-[32px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>

      <p className="text-lp-text-subtle text-[15px] lg:text-base leading-[25.6px] max-w-[650px]">
        {offer.description}
      </p>

      <div className="grid grid-cols-3 gap-x-8 gap-y-6 py-5 border-b border-lp-border-strong">
        {details.map((detail, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {detail.icon}
              <span className="text-brand-gold-main text-xs font-semibold uppercase tracking-[0.5px]">
                {detail.label}
              </span>
            </div>
            <div>
              <span className="text-lp-text-heading text-[15px] font-medium">
                {detail.value}
              </span>
              {detail.note && (
                <span className="text-lp-text-subtle text-[13px] ml-1">
                  {detail.note}
                </span>
              )}
              {"note2" in detail && detail.note2 && (
                <p className="text-lp-text-subtle text-[13px]">
                  {String(detail.note2)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-x-8 items-start mt-auto">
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

        <div className="flex flex-col gap-4">
          <span className="text-brand-gold-main text-sm font-medium">
            Optional Add-ons:
          </span>
          <div className="flex flex-col gap-2.5">
            {offer.addOns.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-brand-gold-main text-xs mt-0.5">✓</span>
                <span className="text-lp-text-muted text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {offer.image && (
            <div className="relative w-full aspect-video border border-lp-border rounded overflow-hidden">
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="text-lp-text-heading text-lg font-bold tracking-[1px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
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
                  <span className="text-lp-text-muted text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SportsMarketingCardMobile({
  offer,
}: {
  offer: SportsMarketingOffer;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-[18px] rounded-[2px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.5)]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(170, 21, 27) 25%, rgb(241, 191, 0) 25%, rgb(241, 191, 0) 75%, rgb(170, 21, 27) 75%)",
            }}
          />
          <span className="text-lp-text-heading text-sm font-bold">
            {offer.countryCode}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {offer.featured && (
            <div className="bg-[#dcfce7] dark:bg-[#1a3b25] px-2.5 py-1 rounded-full">
              <span className="text-[#16a34a] dark:text-[#a7f3d0] text-[9px] font-bold uppercase">
                {offer.category}
              </span>
            </div>
          )}
          <div className="bg-lp-bg-card-alt border border-lp-border px-2.5 py-1 rounded-full">
            <span className="text-lp-text-muted text-[9px] font-bold uppercase">
              {offer.window}
            </span>
          </div>
        </div>
      </div>

      <Link href={offer.buttonHref} className="block">
        <h3 className="text-lp-text-heading text-[18px] font-bold leading-tight hover:text-brand-gold-main transition-colors cursor-pointer">
          {offer.title}
        </h3>
      </Link>

      <p className="text-lp-text-subtle text-[12px] leading-[19px]">
        {offer.description}
      </p>

      <div className="grid grid-cols-2 gap-x-4 gap-y-4 py-3 border-t border-b border-lp-border-strong">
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
            <span className="text-lp-text-heading text-[11px] font-medium">
              {detail.value}
            </span>
          </div>
        ))}
      </div>

      {offer.image && (
        <div className="relative w-full aspect-video border border-lp-border rounded overflow-hidden">
          <Image
            src={offer.image}
            alt={offer.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] via-transparent to-transparent" />
          <div className="absolute bottom-2 left-2">
            <span className="text-lp-text-heading text-sm font-bold tracking-[1px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              {offer.imageLabel}
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <span className="text-brand-gold-main text-[11px] font-medium">
          Optional Add-ons:
        </span>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {offer.addOns.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="text-brand-gold-main text-[10px]">✓</span>
              <span className="text-lp-text-muted text-[11px]">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-brand-gold-main text-[11px] font-medium">
          Included in Package:
        </span>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {offer.included.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="text-brand-gold-main text-[10px]">✓</span>
              <span className="text-lp-text-muted text-[11px]">{item}</span>
            </div>
          ))}
        </div>
      </div>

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
  );
}