"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useGetLandingOffers, useGetLandingOfferCategories } from "@/hooks/use-offers";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { stripHtmlToText } from "@/lib/content-normalizers";
import { Routes } from "@/routes";
import type { Offer, OfferCategory } from "@/services/offers";

function getDescription(desc: Offer["description"]): string {
  return stripHtmlToText(desc) || "";
}

// ─── Sport Marketing Card ─────────────────────────────────────────────────────
function SportMarketingCard({ offer }: { offer: Offer }) {
  const details = (offer.details || {}) as Record<string, any>;
  const img = offer.icon_image || offer.hero_image || "";
  const desc = getDescription(offer.description);
  const badges = Array.isArray(offer.badges) ? offer.badges : [];
  const highlights: string[] = Array.isArray(details.included_in_package)
    ? details.included_in_package
    : Array.isArray(details.includedInPackage)
      ? details.includedInPackage
      : [];

  const grid = [ 
    { label: "League", value: details.league || "TBD" },
    { label: "Placement", value: details.placement || "TBD" },
    { label: "Exposure", value: details.exposure || "TBD" },
    {
      label: "Market",
      value: details.market || offer.country_code || "TBD",
    },
  ];

  return (
    <div className="bg-[#EBEFE6] dark:bg-[#0D0D0D] rounded-[32px] overflow-hidden border border-black/5 dark:border-white/5 h-full">
      <div className="relative h-[300px]">
        {img ? (
          <Image src={img} alt={offer.title} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {(offer.country_code || details.market) && (
          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase">
            {[offer.country_code, details.market].filter(Boolean).join(" • ")}
          </div>
        )}
        {badges.length > 0 && (
          <div className="absolute top-4 right-4 flex flex-wrap items-center gap-1.5 justify-end max-w-[60%]">
            {badges.map((badge, i) => (
              <span
                key={`${badge}-${i}`}
                className="bg-[#a3ff00] text-black text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="p-8">
        {(offer.season_label || offer.deadline) && (
          <div className="flex items-center gap-3 text-[#76B900] dark:text-[#a3ff00] text-[10px] font-bold mb-4 uppercase tracking-wider">
            {offer.season_label && <span>{offer.season_label}</span>}
            {offer.season_label && offer.deadline && (
              <span className="w-1 h-1 bg-current rounded-full" />
            )}
            {offer.deadline && <span>Deadline {offer.deadline}</span>}
          </div>
        )}

        <h3 className="text-3xl font-bold mb-4 text-[#1A1C19] dark:text-white tracking-tight">
          {offer.title}
        </h3>

        {desc && (
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-8 leading-relaxed line-clamp-3">
            {desc}
          </p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 py-6 border-y border-black/5 dark:border-white/5">
          {grid.map((item) => (
            <div key={item.label}>
              <p className="text-[9px] uppercase text-gray-400 font-bold mb-1 tracking-widest">
                {item.label}
              </p>
              <p className="text-xs font-bold text-[#1A1C19] dark:text-white capitalize">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <Link
            href={Routes.applyNowWithProgram("sports-marketing")}
            className="bg-[#a3ff00] text-black px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-transform"
          >
            Apply Now <ArrowUpRight size={16} />
          </Link>
          {highlights.length > 0 && (
            <div className="flex flex-col gap-2">
              {highlights.slice(0, 3).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-[10px] font-bold text-[#76B900] dark:text-[#a3ff00] uppercase tracking-tighter"
                >
                  <Check size={12} strokeWidth={3} /> {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Shared shell for Club / Football Tourism (icon on the side) ──────────────
function OfferShellCard({
  offer,
  meta,
  applyHref,
}: {
  offer: Offer;
  meta: { label: string; value: any }[];
  applyHref: string;
}) {
  const details = (offer.details || {}) as Record<string, any>;
  const icon = offer.icon_image || offer.hero_image || "";
  const desc = getDescription(offer.description);

  return (
    <div className="bg-[#EBEFE6] dark:bg-[#0D0D0D] rounded-[32px] overflow-hidden border border-black/5 dark:border-white/5 flex flex-col h-full p-6 lg:p-8">
      {/* Header: icon on the side of title + description */}
      <div className="flex items-start gap-5 mb-6">
        <div className="relative w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/5 dark:border-white/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
          {icon ? (
            <Image
              src={icon}
              alt={offer.title}
              fill
              className="object-contain p-2"
            />
          ) : (
            <span className="text-3xl">⚽</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {(offer.country_code || details.location) && (
              <span className="bg-black/10 dark:bg-white/10 text-[#1A1C19] dark:text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase">
                {[offer.country_code, details.location]
                  .filter(Boolean)
                  .join(" • ")}
              </span>
            )}
            {offer.season_label && (
              <span className="bg-[#a3ff00] text-black text-[10px] font-black px-2.5 py-1 rounded-lg">
                {offer.season_label}
              </span>
            )}
          </div>
          <h3 className="text-xl lg:text-2xl font-bold text-[#1A1C19] dark:text-white tracking-tight leading-snug">
            {offer.title}
          </h3>
          {desc && (
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mt-2 line-clamp-3">
              {desc}
            </p>
          )}
        </div>
      </div>

      {meta.length > 0 && (
        <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-black/5 dark:border-white/5">
          {meta.map((m) => (
            <div key={m.label}>
              <p className="text-[9px] uppercase text-gray-400 font-bold mb-1 tracking-widest">
                {m.label}
              </p>
              <p className="text-xs font-bold text-[#1A1C19] dark:text-white capitalize">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto">
        <Link
          href={applyHref}
          className="inline-flex items-center gap-2 bg-[#a3ff00] text-black px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform"
        >
          Apply Now <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}

// ─── Club Offer Card ──────────────────────────────────────────────────────────
function ClubOfferCard({ offer }: { offer: Offer }) {
  const details = (offer.details || {}) as Record<string, any>;
  const meta = [
    { label: "Club", value: details.club || offer.title },
    { label: "Location", value: details.location || offer.country_code },
    { label: "Type", value: details.type },
    { label: "Duration", value: details.duration },
    { label: "Deadline", value: offer.deadline },
  ]
    .filter((m) => m.value)
    .slice(0, 4);

  return (
    <OfferShellCard
      offer={offer}
      meta={meta}
      applyHref={Routes.applyNowWithProgram("player-management")}
    />
  );
}

// ─── Football Tourism Card ────────────────────────────────────────────────────
function FootballTourismCard({ offer }: { offer: Offer }) {
  const details = (offer.details || {}) as Record<string, any>;
  const meta = [
    { label: "Location", value: details.location || offer.country_code },
    { label: "Position", value: details.position },
    { label: "Age", value: details.age },
    { label: "Deadline", value: offer.deadline },
  ]
    .filter((m) => m.value)
    .slice(0, 4);

  return (
    <OfferShellCard
      offer={offer}
      meta={meta}
      applyHref={Routes.applyNowWithProgram("football-tourism")}
    />
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function OfferCardSkeleton() {
  return (
    <div className="bg-[#EBEFE6] dark:bg-[#0D0D0D] rounded-[32px] border border-black/5 dark:border-white/5 overflow-hidden animate-pulse p-6 lg:p-8">
      <div className="flex items-start gap-5 mb-6">
        <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-zinc-200 dark:bg-zinc-800 flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-6 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 py-4 border-y border-black/5 dark:border-white/5 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-8 rounded bg-zinc-200 dark:bg-zinc-800" />
        ))}
      </div>
      <div className="h-10 w-32 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}

// ─── Card Router ──────────────────────────────────────────────────────────────
function OfferCard({ offer, categorySlug }: { offer: Offer; categorySlug: string }) {
  if (categorySlug === "sports_marketing_offers") return <SportMarketingCard offer={offer} />;
  if (categorySlug === "club_offers") return <ClubOfferCard offer={offer} />;
  return <FootballTourismCard offer={offer} />;
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function OffersSection() {
  const { data: categories = [], isLoading: isLoadingCats } = useGetLandingOfferCategories();
  const [activeTabSlug, setActiveTabSlug] = useState<string | null>(null);

  useEffect(() => {
    if (categories.length > 0 && !activeTabSlug) {
      setActiveTabSlug(categories[0].slug);
    }
  }, [categories, activeTabSlug]);

  const { data: offers = [], isLoading: isLoadingOffers } = useGetLandingOffers(activeTabSlug || "");

  const isLoading = isLoadingCats || isLoadingOffers;

  return (
    <section className="w-full bg-white dark:bg-black py-20 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a3ff00]" />
              <span className="text-[10px] uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] font-bold">
                Exclusive Offers
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-[#1A1C19] dark:text-white">
              Browse All <br /> Opportunities
            </h2>
          </div>

          {categories.length > 0 && (
            <div className="bg-black/5 dark:bg-white/5 p-1.5 rounded-full flex gap-1 overflow-x-auto scrollbar-hide w-full lg:w-fit">
              {(categories as OfferCategory[]).map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveTabSlug(cat.slug)}
                  className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTabSlug === cat.slug
                      ? "bg-[#a3ff00] text-black"
                      : "text-gray-500 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cards */}
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          numberOfSkeleton={4}
          skeleton={<OfferCardSkeleton />}
          contentClassName="grid grid-cols-1 md:grid-cols-2 gap-8"
          data={(offers as Offer[]).length}
          emptyState={
            <p className="col-span-2 text-center py-16 text-gray-400 text-sm">
              No offers available in this category right now.
            </p>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(offers as Offer[]).map((offer) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <OfferCard offer={offer} categorySlug={activeTabSlug || ""} />
              </motion.div>
            ))}
          </div>
        </FetchLoadingAndEmptyState>
      </div>
    </section>
  );
}
